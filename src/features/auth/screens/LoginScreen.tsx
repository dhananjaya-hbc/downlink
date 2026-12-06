import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { ControlledTextField } from '@/components/ControlledTextField';
import { Screen } from '@/components/Screen';
import type { AuthStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { useLoginMutation } from '../authApi';
import { getAuthErrorMessage } from '../getAuthErrorMessage';
import { loginSchema, type LoginInput } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

// TODO (your turn): replace with your own message in Downlink style.
// Remember DummyJSON does not really save new users, so mention the demo account.
const REGISTERED_MESSAGE =
  'Enlistment received. Use the demo account: emilys / emilyspass';

export default function LoginScreen({ navigation, route }: Props) {
  const { colors, spacing } = useTheme();
  const [login, { isLoading, error }] = useLoginMutation();
  const justRegistered = route.params?.registered === true;

  const { control, handleSubmit } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema), // validation rules come from schemas.ts
    defaultValues: { username: '', password: '' },
  });

  // Only runs when the form is valid. On success, onQueryStarted in authApi
  // stores the token + user, and RootNavigator switches to the main tabs.
  const onSubmit = (values: LoginInput) => login(values);

  return (
    <Screen>
      <ScrollView keyboardShouldPersistTaps="handled">
        <AppText variant="title" style={{ marginTop: spacing.xl }}>
          CREW ACCESS FORM
        </AppText>
        <AppText variant="caption" style={{ marginBottom: spacing.xl }}>
          Demo account: emilys / emilyspass
        </AppText>

        {justRegistered ? (
          <AppText
            color={colors.success}
            accessibilityRole="alert"
            style={{ marginBottom: spacing.lg }}
          >
            {REGISTERED_MESSAGE}
          </AppText>
        ) : null}

        <ControlledTextField
          control={control}
          name="username"
          label="Username"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <ControlledTextField
          control={control}
          name="password"
          label="Password"
          secureTextEntry
          autoCapitalize="none"
        />

        {error ? (
          <AppText
            color={colors.danger}
            accessibilityRole="alert"
            style={{ marginBottom: spacing.md }}
          >
            {getAuthErrorMessage(error)}
          </AppText>
        ) : null}

        <Button
          label="Initiate Downlink"
          icon="radio"
          loading={isLoading}
          onPress={handleSubmit(onSubmit)}
        />
        <View style={{ height: spacing.md }} />
        <Button
          label="Enlist"
          variant="outline"
          onPress={() => navigation.navigate('Register')}
        />
      </ScrollView>
    </Screen>
  );
}
