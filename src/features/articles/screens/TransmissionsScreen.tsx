import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native';

import { useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import { Stamp } from '@/components/Stamp';
import {
  selectIsOnline,
  selectLastArticles,
  selectLastSyncedAt,
} from '@/features/offline/selectors';
import type { TransmissionsStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { formatRelativeTime } from '@/utils/relativeTime';
import { useGetArticlesInfiniteQuery } from '../articlesApi';
import { flattenPages } from '../flattenPages';
import { TelexSlip } from '../components/TelexSlip';

type Props = NativeStackScreenProps<TransmissionsStackParamList, 'Transmissions'>;

export default function TransmissionsScreen({ navigation }: Props) {
  const { colors, spacing } = useTheme();
  const {
    data,
    isLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
    refetch,
  } = useGetArticlesInfiniteQuery();
  const isOnline = useAppSelector(selectIsOnline);
  const onboard = useAppSelector(selectLastArticles);
  const lastSyncedAt = useAppSelector(selectLastSyncedAt);

  // Fresh pages if we have them, otherwise the saved onboard copy
  const articles = data ? flattenPages(data.pages) : onboard;
  const usingOnboardCopy = !isOnline || data === undefined;

  // Called by the list when you scroll near the bottom
  const loadMore = () => {
    // Offline there is nothing to load; the next page would only fail
    if (isOnline && hasNextPage && !isFetching) fetchNextPage();
  };

  // Error / loading screens only when there is NOTHING to show
  if (articles.length === 0 && isLoading) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  if (articles.length === 0 && error) {
    return (
      <Screen>
        <ErrorState message="Could not receive transmissions." onRetry={refetch} />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <FlatList
        data={articles}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5} // 0.5 = when the bottom is half a screen away
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, flexGrow: 1 }}
        ListHeaderComponent={
          usingOnboardCopy && articles.length > 0 ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: spacing.lg,
              }}
            >
              <Stamp label="Onboard copy" color={colors.secondary} />
              {lastSyncedAt ? (
                <AppText variant="label" color={colors.textMuted}>
                  Last sync {formatRelativeTime(new Date(lastSyncedAt).toISOString())}
                </AppText>
              ) : null}
            </View>
          ) : undefined
        }
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator
              color={colors.primary}
              style={{ marginVertical: spacing.lg }}
            />
          ) : undefined
        }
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
