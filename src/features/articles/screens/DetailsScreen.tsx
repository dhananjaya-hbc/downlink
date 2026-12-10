import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import { Alert, Linking, ScrollView, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { ErrorState } from '@/components/ErrorState';
import { PaperCard } from '@/components/PaperCard';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import { Stamp } from '@/components/Stamp';
import { useAppSelector } from '@/app/hooks';
import { LogButton } from '@/features/favourites/components/LogButton';
import { selectOfflineArticleById } from '@/features/offline/selectors';
import type { TransmissionsStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { formatRelativeTime } from '@/utils/relativeTime';
import { useGetArticleQuery } from '../articlesApi';

type Props = NativeStackScreenProps<TransmissionsStackParamList, 'Details'>;

export default function DetailsScreen({ route }: Props) {
  const { id } = route.params; // the ONLY thing we receive; the rest is loaded here
  const { colors, spacing, borderWidth } = useTheme();
  const { data, isLoading, refetch } = useGetArticleQuery(id);
  // No network? Look the id up in favourites, then in the cached list.
  const savedCopy = useAppSelector(selectOfflineArticleById(id));
  const article = data ?? savedCopy;

  if (!article && isLoading) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  if (!article) {
    return (
      <Screen>
        <ErrorState
          message="Transmission garbled. Check your signal and retry."
          onRetry={refetch}
        />
      </Screen>
    );
  }

  const openReport = () => {
    Linking.openURL(article.url).catch(() =>
      Alert.alert('Could not open the full report'),
    );
  };

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        {/* Hero photo with the status stamp slapped on its corner */}
        {article.image_url ? (
          <View style={{ marginBottom: spacing.lg }}>
            <Image
              source={{ uri: article.image_url }}
              style={{
                width: '100%',
                aspectRatio: 16 / 9,
                borderWidth,
                borderColor: colors.border,
              }}
              contentFit="cover"
              cachePolicy="disk"
              accessibilityLabel={article.title}
            />
            <View style={{ position: 'absolute', top: spacing.md, right: spacing.md }}>
              {/* data is undefined when we are showing the saved copy */}
              {data ? (
                <Stamp label="Decoded" color={colors.success} />
              ) : (
                <Stamp label="Onboard copy" color={colors.secondary} />
              )}
            </View>
          </View>
        ) : null}

        <PaperCard>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              backgroundColor: colors.secondary,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
            }}
          >
            <AppText
              variant="label"
              color={colors.background}
              style={{ fontWeight: 'bold' }}
            >
              TX-{article.id}
            </AppText>
            <AppText variant="label" color={colors.background}>
              {formatRelativeTime(article.published_at)}
            </AppText>
          </View>

          <View style={{ padding: spacing.lg }}>
            <AppText variant="label" color={colors.primary}>
              From {article.news_site}
            </AppText>
            <AppText variant="heading" style={{ marginTop: spacing.xs }}>
              {article.title}
            </AppText>

            {/* Tear line between the headline and the message body */}
            <View style={{ height: 1, overflow: 'hidden', marginVertical: spacing.md }}>
              <View
                style={{
                  height: 4,
                  borderWidth: 1,
                  borderStyle: 'dashed',
                  borderColor: colors.border,
                }}
              />
            </View>

            <AppText>{article.summary}</AppText>

            <View style={{ marginTop: spacing.lg, alignItems: 'flex-start' }}>
              <LogButton article={article} showLabel />
            </View>
          </View>
        </PaperCard>

        <View style={{ marginTop: spacing.lg }}>
          <Button label="Open full report" icon="external-link" onPress={openReport} />
        </View>
      </ScrollView>
    </Screen>
  );
}
