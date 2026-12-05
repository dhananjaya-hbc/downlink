import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppText } from '@/components/AppText';
import { Screen } from '@/components/Screen';
import type { TransmissionsStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<TransmissionsStackParamList, 'Details'>;

export default function DetailsScreen({ route }: Props) {
  const { id } = route.params; // typed as number
  return (
    <Screen>
      <AppText variant="label">TX-{id}</AppText>
      <AppText variant="caption">Placeholder — loads its own data in Step 12.</AppText>
    </Screen>
  );
}
