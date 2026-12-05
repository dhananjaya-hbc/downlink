import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import type { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppText variant="title">ENLIST</AppText>
      <AppText variant="caption">Placeholder — real form comes in Step 9.</AppText>
      <Button label="Back" variant="outline" onPress={() => navigation.goBack()} />
    </Screen>
  );
}
