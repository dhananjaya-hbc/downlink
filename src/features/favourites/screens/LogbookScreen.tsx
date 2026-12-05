import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';

export default function LogbookScreen() {
  return (
    <Screen>
      <EmptyState title="LOGBOOK EMPTY" message="No transmissions logged yet." />
    </Screen>
  );
}
