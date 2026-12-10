import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BrandHeader } from '@/components/BrandHeader';
import { Button } from '@/components/Button';
import { ControlledTextField } from '@/components/ControlledTextField';
import { FormSheet } from '@/components/FormSheet';
import { Screen } from '@/components/Screen';
import type { AuthStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { useRegisterMutation } from '../authApi';
import { registerSchema, type RegisterInput } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { colors, spacing } = useTheme();
  const [register, { isLoading, error }] = useRegisterMutation();

  const { control, handleSubmit } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterInput) => {
    try {
      // unwrap() throws if the request failed, so we only redirect on success
      await register({
        firstName: values.firstName,
        username: values.username,
        email: values.email,
        password: values.password,
      }).unwrap();
      navigation.navigate('Login', { registered: true });
    } catch {
      // the mutation's `error` is shown below
    }
  };

  return (
    <Screen>
      <ScrollView keyboardShouldPersistTaps="handled">
        <BrandHeader />
        <FormSheet title="ENLISTMENT FORM" code="FORM 12-A">
          <ControlledTextField control={control} name="firstName" label="First name" />
          <ControlledTextField
            control={control}
            name="username"
            label="Username"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <ControlledTextField
            control={control}
            name="email"
            label="Email"
            keyboardType="email-address"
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
          <ControlledTextField
            control={control}
            name="confirmPassword"
            label="Confirm password"
            secureTextEntry
            autoCapitalize="none"
          />

          {error ? (
            <AppText
              color={colors.danger}
              accessibilityRole="alert"
              style={{ marginBottom: spacing.md }}
            >
              Could not complete enlistment. Check your connection and try again.
            </AppText>
          ) : null}

          <Button
            label="Enlist"
            icon="user-plus"
            loading={isLoading}
            onPress={handleSubmit(onSubmit)}
          />
          <View style={{ height: spacing.md }} />
          <Button
            label="Back to Crew Access"
            variant="outline"
            onPress={() => navigation.goBack()}
          />
        </FormSheet>
      </ScrollView>
    </Screen>
  );
}
