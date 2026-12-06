import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, RefreshControl } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import type { TransmissionsStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { useGetArticlesQuery } from '../articlesApi';
import { TelexSlip } from '../components/TelexSlip';

type Props = NativeStackScreenProps<TransmissionsStackParamList, 'Transmissions'>;

export default function TransmissionsScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { data, isLoading, isFetching, error, refetch } = useGetArticlesQuery();

  // Pick exactly one state to show
  if (isLoading) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <ErrorState message="Could not receive transmissions." onRetry={refetch} />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, flexGrow: 1 }}
        renderItem={({ item }) => (
          <TelexSlip
            article={item}
            // Only the id travels to Details; it loads its own data
            onPress={() => navigation.navigate('Details', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          // TODO (your turn): write your own title + message in Downlink style
          <EmptyState title="NO SIGNAL" message="No transmissions available." />
        }
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={() => {
              refetch(); // wrapped: RefreshControl expects a function that returns nothing
            }}
            title="RE-SCANNING FREQUENCIES"
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />
    </Screen>
  );
}
