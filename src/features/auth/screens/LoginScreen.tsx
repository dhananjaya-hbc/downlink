import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import type { AuthStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { useLoginMutation } from '../authApi';
import { getAuthErrorMessage } from '../getAuthErrorMessage';
import { loginSchema, type LoginInput } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { colors, spacing } = useTheme();
  const [login, { isLoading, error }] = useLoginMutation();

  const { control, handleSubmit, formState } = useForm<LoginInput>({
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

        <Controller
          control={control}
          name="username"
          render={({ field }) => (
            <TextField
              label="Username"
              autoCapitalize="none"
              autoCorrect={false}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.username?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <TextField
              label="Password"
              secureTextEntry
              autoCapitalize="none"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.password?.message}
            />
          )}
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
