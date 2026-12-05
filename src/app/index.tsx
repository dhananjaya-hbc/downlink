// TEMPORARY preview screen for Step 3: shows every base component.
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import { Stamp } from '@/components/Stamp';
import { TextField } from '@/components/TextField';
import { useTheme } from '@/theme/useTheme';

export default function ComponentPreview() {
  const { spacing } = useTheme();
  return (
    <Screen>
      <ScrollView>
        <AppText variant="title">DOWNLINK</AppText>
        <AppText variant="label">TX-24813 · NASA</AppText>
        <AppText variant="caption">Space news, received.</AppText>

        <View style={{ marginVertical: spacing.lg }}>
          <Stamp label="Received" />
        </View>

        <TextField label="Callsign" placeholder="emilys" />
        <TextField label="Passcode" placeholder="••••••" error="Passcode is required" />

        <Button label="Initiate downlink" icon="radio" onPress={() => {}} />
        <View style={{ height: spacing.md }} />
        <Button label="End session" variant="outline" icon="log-out" onPress={() => {}} />

        <View style={{ height: spacing.xl }} />
        <LoadingState />
        <ErrorState message="Could not reach the ground station." onRetry={() => {}} />
        {/* TODO (your turn): write your own title + message here */}
        <EmptyState title="TITLE HERE" message="Message here" />
      </ScrollView>
    </Screen>
  );
}
