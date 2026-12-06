import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import type { TransmissionsStackParamList } from '@/navigation/types';
import { useGetArticlesQuery } from '../articlesApi';

type Props = NativeStackScreenProps<TransmissionsStackParamList, 'Transmissions'>;

export default function TransmissionsScreen({ navigation }: Props) {
  // TEMPORARY (Step 10): proves the API works. Step 11 replaces this with the real list.
  const { data, isLoading, error } = useGetArticlesQuery();

  return (
    <Screen>
      <AppText variant="caption">
        {isLoading
          ? 'Loading…'
          : error
            ? 'Request failed'
            : `${data?.length} transmissions received`}
      </AppText>
      <AppText variant="body">{data?.[0]?.title}</AppText>
      {/* Params are type-checked: navigate('Details') without { id } would not compile */}
      <Button
        label="Open TX-1"
        onPress={() => navigation.navigate('Details', { id: 1 })}
      />
    </Screen>
  );
}
