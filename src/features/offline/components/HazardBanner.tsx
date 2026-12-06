import Feather from '@expo/vector-icons/Feather';
import { View } from 'react-native';

import { useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme/useTheme';
import { selectIsOnline, selectJustReconnected, selectSyncedCount } from '../selectors';

// Diagonal warning stripes: narrow alternating bars, each skewed
function Stripes() {
  const { colors } = useTheme();
  return (
    <View style={{ height: 8, overflow: 'hidden', flexDirection: 'row' }}>
      {Array.from({ length: 60 }, (_, i) => (
        <View
          key={i}
          style={{
            width: 14,
            backgroundColor: i % 2 === 0 ? colors.hazardA : colors.hazardB,
            transform: [{ skewX: '-35deg' }],
          }}
        />
      ))}
    </View>
  );
}

export function HazardBanner() {
  const isOnline = useAppSelector(selectIsOnline);
  const justReconnected = useAppSelector(selectJustReconnected);
  const syncedCount = useAppSelector(selectSyncedCount);
  const { colors, spacing } = useTheme();

  if (!isOnline) {
    return (
      <View
        accessibilityRole="alert"
        accessibilityLabel="Downlink lost. Operating on onboard records."
      >
        <Stripes />
        <View
          style={{
            backgroundColor: colors.hazardB,
            flexDirection: 'row',
            alignItems: 'center',
            padding: spacing.sm,
          }}
        >
          <Feather name="wifi-off" size={16} color={colors.hazardA} />
          <AppText
            variant="label"
            color={colors.hazardA}
            style={{ marginLeft: spacing.sm, flex: 1, fontSize: 11 }}
          >
            DOWNLINK LOST · OPERATING ON ONBOARD RECORDS
          </AppText>
        </View>
        <Stripes />
      </View>
    );
  }

  if (justReconnected) {
    return (
      <View
        accessibilityRole="alert"
        style={{
          backgroundColor: colors.success,
          padding: spacing.sm,
          alignItems: 'center',
        }}
      >
        <AppText variant="label" color={colors.background} style={{ fontSize: 11 }}>
          DOWNLINK RESTORED
          {syncedCount !== null ? ` · ${syncedCount} TRANSMISSIONS SYNCED` : ''}
        </AppText>
      </View>
    );
  }

  return null;
}
