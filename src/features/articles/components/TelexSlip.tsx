import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { PaperCard } from '@/components/PaperCard';
import { Stamp } from '@/components/Stamp';
import { useAppSelector } from '@/app/hooks';
import { LogButton } from '@/features/favourites/components/LogButton';
import { selectIsFavourite } from '@/features/favourites/favouritesSlice';
import { useTheme } from '@/theme/useTheme';
import { formatRelativeTime } from '@/utils/relativeTime';
import type { Article } from '../types';

interface Props {
  article: Article;
  onPress: () => void;
}

// One article as a paper telex slip
export function TelexSlip({ article, onPress }: Props) {
  const { colors, spacing } = useTheme();
  const isLogged = useAppSelector(selectIsFavourite(article.id));

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Transmission ${article.id}: ${article.title}`}
      style={({ pressed }) => ({
        // sinks into the page when pressed, like a physical key
        transform: [{ translateX: pressed ? 2 : 0 }, { translateY: pressed ? 2 : 0 }],
      })}
    >
      <PaperCard style={{ marginBottom: spacing.xl }}>
        {/* Header band: telex code on the left, source on the right */}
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
          <AppText
            variant="label"
            color={colors.background}
            numberOfLines={1}
            style={{ flexShrink: 1, marginLeft: spacing.md }}
          >
            {article.news_site}
          </AppText>
        </View>

        {/* Dashed tear line under the header */}
        <View style={{ height: 1, overflow: 'hidden' }}>
          <View
            style={{
              height: 4,
              borderWidth: 1,
              borderStyle: 'dashed',
              borderColor: colors.border,
            }}
          />
        </View>

        <View style={{ padding: spacing.md }}>
          {article.image_url ? (
            <View>
              <Image
                source={{ uri: article.image_url }}
                style={{
                  width: '100%',
                  aspectRatio: 16 / 9, // scales with the card width instead of a fixed height
                  backgroundColor: colors.background,
                }}
                contentFit="cover"
                cachePolicy="disk" // keeps images available offline
                accessibilityLabel={article.title}
              />
              {/* Stamp slapped on the corner of the photo */}
              <View style={{ position: 'absolute', top: spacing.sm, right: spacing.sm }}>
                <Stamp label="Received" />
              </View>
            </View>
          ) : null}

          <AppText variant="heading" style={{ fontSize: 18, marginTop: spacing.md }}>
            {article.title}
          </AppText>
          <AppText numberOfLines={2} style={{ marginTop: spacing.xs }}>
            {article.summary}
          </AppText>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: spacing.sm,
            }}
          >
            <AppText variant="label" color={colors.textMuted}>
              {formatRelativeTime(article.published_at)}
            </AppText>
            {isLogged ? (
              <Stamp label="Logged" color={colors.success} rotate={-4} />
            ) : null}
            <LogButton article={article} />
          </View>
        </View>
      </PaperCard>
    </Pressable>
  );
}
