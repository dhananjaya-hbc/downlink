import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import type { TransmissionsStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<TransmissionsStackParamList, 'Transmissions'>;

export default function TransmissionsScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppText variant="caption">Placeholder — real list comes in Step 11.</AppText>
      {/* Params are type-checked: navigate('Details') without { id } would not compile */}
      <Button
        label="Open TX-1"
        onPress={() => navigation.navigate('Details', { id: 1 })}
      />
    </Screen>
  );
}
