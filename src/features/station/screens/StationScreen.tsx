import { ScrollView, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { PaperCard } from '@/components/PaperCard';
import { Screen } from '@/components/Screen';
import { endSession } from '@/features/auth/endSession';
import { selectFavourites } from '@/features/favourites/favouritesSlice';
import { SignalDot } from '@/features/offline/components/SignalDot';
import {
  selectIsOnline,
  selectLastArticles,
  selectLastSyncedAt,
} from '@/features/offline/selectors';
import { useTheme } from '@/theme/useTheme';
import { formatRelativeTime } from '@/utils/relativeTime';
import { StatRow } from '../components/StatRow';
import { selectThemeMode, toggleMode } from '../themeSlice';

export default function StationScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const cachedCount = useAppSelector(selectLastArticles).length;
  const loggedCount = useAppSelector(selectFavourites).length;
  const lastSyncedAt = useAppSelector(selectLastSyncedAt);
  const isOnline = useAppSelector(selectIsOnline);
  const mode = useAppSelector(selectThemeMode);
  const { colors, spacing, borderWidth } = useTheme();

  return (
    <Screen>
      <ScrollView>
        <AppText variant="title" style={{ marginBottom: spacing.lg }}>
          STATION
        </AppText>

        {/* Crew ID card */}
        <PaperCard style={{ marginBottom: spacing.xl }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: spacing.lg,
              gap: spacing.lg,
            }}
          >
            <View
              accessibilityElementsHidden
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth,
                borderColor: colors.border,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AppText variant="title" color={colors.background}>
                {user?.firstName?.charAt(0).toUpperCase() ?? '?'}
              </AppText>
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="label" color={colors.primary}>
                Crew ID
              </AppText>
              <AppText variant="heading">Cmdr. {user?.firstName}</AppText>
              <AppText variant="caption">Callsign: {user?.username}</AppText>
            </View>
          </View>
        </PaperCard>

        <PaperCard>
          <View style={{ backgroundColor: colors.secondary, padding: spacing.md }}>
            <AppText
              variant="label"
              color={colors.background}
              style={{ fontWeight: 'bold' }}
            >
              Onboard memory
            </AppText>
          </View>
          <View style={{ paddingHorizontal: spacing.lg }}>
            <StatRow label="Transmissions cached" value={String(cachedCount)} />
            <StatRow label="Entries logged" value={String(loggedCount)} />
            <StatRow
              label="Last sync"
              value={
                lastSyncedAt
                  ? formatRelativeTime(new Date(lastSyncedAt).toISOString())
                  : 'NEVER'
              }
            />
            <StatRow label="Signal" value={isOnline ? 'ONLINE' : 'OFFLINE'}>
              <SignalDot />
            </StatRow>
          </View>
        </PaperCard>

        <View style={{ marginTop: spacing.xl }}>
          {/* Shows the mode you would switch TO */}
          <Button
            label={mode === 'day' ? 'Night Ops' : 'Day Ops'}
            variant="outline"
            icon={mode === 'day' ? 'moon' : 'sun'}
            onPress={() => dispatch(toggleMode())}
          />
        </View>

        <View style={{ marginTop: spacing.md }}>
          <Button
            label="End Session"
            variant="outline"
            icon="log-out"
            onPress={() => dispatch(endSession())}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
