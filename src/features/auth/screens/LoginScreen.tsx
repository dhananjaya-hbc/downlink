import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import type { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppText variant="title">CREW ACCESS FORM</AppText>
      <AppText variant="caption">Placeholder — real form comes in Step 7.</AppText>
      <Button
        label="Enlist"
        variant="outline"
        onPress={() => navigation.navigate('Register')}
      />
    </Screen>
  );
}
