import { ScrollView, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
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
  const { spacing } = useTheme();

  return (
    <Screen>
      <ScrollView>
        <AppText variant="title">STATION</AppText>
        <AppText variant="label" style={{ marginTop: spacing.md }}>
          Cmdr. {user?.firstName}
        </AppText>
        <AppText variant="caption" style={{ marginBottom: spacing.xl }}>
          Callsign: {user?.username}
        </AppText>

        <AppText variant="heading" style={{ marginBottom: spacing.sm }}>
          ONBOARD MEMORY
        </AppText>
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
