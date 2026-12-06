import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import { Alert, Linking, ScrollView, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { ErrorState } from '@/components/ErrorState';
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
  const { colors, spacing } = useTheme();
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
        {/* TODO (your turn): write your own message in Downlink style */}
        <ErrorState message="Could not decode this transmission." onRetry={refetch} />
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <AppText variant="label" color={colors.textMuted} style={{ flex: 1 }}>
            TX-{article.id} · {article.news_site}
          </AppText>
          {/* data is undefined when we are showing the saved copy */}
          {data ? (
            <Stamp label="Decoded" color={colors.success} />
          ) : (
            <Stamp label="Onboard copy" color={colors.secondary} />
          )}
        </View>

        {article.image_url ? (
          <Image
            source={{ uri: article.image_url }}
            style={{ width: '100%', aspectRatio: 16 / 9, marginVertical: spacing.lg }}
            contentFit="cover"
            cachePolicy="disk"
            accessibilityLabel={article.title}
          />
        ) : null}

        <AppText variant="heading">{article.title}</AppText>
        <AppText
          variant="label"
          color={colors.textMuted}
          style={{ marginVertical: spacing.md }}
        >
          {formatRelativeTime(article.published_at)}
        </AppText>
        <AppText>{article.summary}</AppText>

        <View style={{ marginTop: spacing.lg, alignItems: 'flex-start' }}>
          <LogButton article={article} showLabel />
        </View>

        <View style={{ marginTop: spacing.md }}>
          <Button label="Open full report" icon="external-link" onPress={openReport} />
        </View>
      </ScrollView>
    </Screen>
  );
}
