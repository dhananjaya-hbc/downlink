import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { endSession } from '@/features/auth/endSession';
import { useTheme } from '@/theme/useTheme';

export default function StationScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { spacing } = useTheme();

  return (
    <Screen>
      <AppText variant="title">STATION</AppText>
      <AppText variant="label" style={{ marginTop: spacing.md }}>
        Cmdr. {user?.firstName}
      </AppText>
      <AppText variant="caption" style={{ marginBottom: spacing.xl }}>
        Callsign: {user?.username}
      </AppText>
      <Button
        label="End Session"
        variant="outline"
        icon="log-out"
        onPress={() => dispatch(endSession())}
      />
    </Screen>
  );
}
