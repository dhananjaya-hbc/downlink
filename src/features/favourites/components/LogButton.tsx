import Feather from '@expo/vector-icons/Feather';
import { Pressable } from 'react-native';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import type { Article } from '@/features/articles/types';
import { useTheme } from '@/theme/useTheme';
import { selectIsFavourite, toggleFavourite } from '../favouritesSlice';

interface Props {
  article: Article;
  showLabel?: boolean; // icon only on cards, icon + text on Details
}

// Star button: logs a transmission to the Mission Logbook, or removes it
export function LogButton({ article, showLabel = false }: Props) {
  const dispatch = useAppDispatch();
  const isLogged = useAppSelector(selectIsFavourite(article.id));
  const { colors, spacing, touchTarget } = useTheme();
  const tint = isLogged ? colors.primary : colors.textMuted;
  const label = isLogged ? 'Remove from log' : 'Log transmission';

  return (
    <Pressable
      onPress={() => dispatch(toggleFavourite(article))}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: isLogged }}
      hitSlop={8}
      style={{
        minHeight: touchTarget,
        minWidth: touchTarget,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Feather name="star" size={24} color={tint} />
      {showLabel ? (
        <AppText variant="label" color={tint} style={{ marginLeft: spacing.sm }}>
          {label}
        </AppText>
      ) : null}
    </Pressable>
  );
}
