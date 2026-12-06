import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { FlatList, Pressable, View } from 'react-native';

import { useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import type { MainTabParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';
import { formatEntry } from '@/utils/formatEntry';
import { formatRelativeTime } from '@/utils/relativeTime';
import { LogButton } from '../components/LogButton';
import { selectFavourites } from '../favouritesSlice';

type Props = BottomTabScreenProps<MainTabParamList, 'Logbook'>;

export default function LogbookScreen({ navigation }: Props) {
  const entries = useAppSelector(selectFavourites);
  const { colors, spacing, borderWidth } = useTheme();

  return (
    <Screen>
      <AppText variant="title" style={{ marginBottom: spacing.lg }}>
        MISSION LOGBOOK
      </AppText>
      <FlatList
        data={entries}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ flexGrow: 1 }}
        ListEmptyComponent={
          <EmptyState
            title="LOGBOOK EMPTY"
            message="No transmissions logged yet. Tap the star on a transmission to log it."
          />
        }
        renderItem={({ item, index }) => (
          // "Ruled notebook" row: a line under each entry
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderBottomWidth: borderWidth,
              borderBottomColor: colors.border,
              paddingVertical: spacing.sm,
            }}
          >
            <Pressable
              style={{ flex: 1, minHeight: 48, justifyContent: 'center' }}
              accessibilityRole="button"
              accessibilityLabel={`${formatEntry(index)}: ${item.title}`}
              // Details lives inside the Transmissions tab's stack, so go through that tab
              onPress={() =>
                navigation.navigate('TransmissionsTab', {
                  screen: 'Details',
                  params: { id: item.id },
                })
              }
            >
              <AppText variant="label" color={colors.primary}>
                {formatEntry(index)}
              </AppText>
              <AppText numberOfLines={2} style={{ fontWeight: '600' }}>
                {item.title}
              </AppText>
              <AppText variant="caption">
                {item.news_site} · {formatRelativeTime(item.published_at)}
              </AppText>
            </Pressable>
            <LogButton article={item} />
          </View>
        )}
      />
    </Screen>
  );
}
