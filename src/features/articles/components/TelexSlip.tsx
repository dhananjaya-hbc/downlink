import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/AppText';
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
  const { colors, spacing, radius, borderWidth } = useTheme();
  const isLogged = useAppSelector(selectIsFavourite(article.id));

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Transmission ${article.id}: ${article.title}`}
      style={({ pressed }) => ({
        backgroundColor: colors.surface,
        borderWidth,
        borderColor: colors.border,
        borderRadius: radius.sm,
        marginBottom: spacing.lg,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      {/* Dashed "tear line": a tall dashed box clipped to 1px by its wrapper */}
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
        <AppText
          variant="label"
          color={colors.textMuted}
          numberOfLines={1}
          style={{ marginRight: 96 }} // leave room for the stamp
        >
          TX-{article.id} · {article.news_site}
        </AppText>

        {article.image_url ? (
          <Image
            source={{ uri: article.image_url }}
            style={{
              width: '100%',
              aspectRatio: 16 / 9, // scales with the card width instead of a fixed height
              marginVertical: spacing.md,
              backgroundColor: colors.background,
            }}
            contentFit="cover"
            cachePolicy="disk" // keeps images available offline
            accessibilityLabel={article.title}
          />
        ) : null}

        <AppText variant="heading" style={{ fontSize: 18 }}>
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
          {isLogged ? <Stamp label="Logged" color={colors.success} rotate={-4} /> : null}
          <LogButton article={article} />
        </View>
      </View>

      <View style={{ position: 'absolute', top: spacing.lg, right: spacing.sm }}>
        <Stamp label="Received" />
      </View>
    </Pressable>
  );
}
