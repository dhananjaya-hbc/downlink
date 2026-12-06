import { useAppSelector } from '@/app/hooks';
import { AppText } from '@/components/AppText';

// "Cmdr. Emily" for screen headers
export function CommanderBadge() {
  const firstName = useAppSelector((state) => state.auth.user?.firstName);
  if (!firstName) return null;
  return <AppText variant="label">Cmdr. {firstName}</AppText>;
}
