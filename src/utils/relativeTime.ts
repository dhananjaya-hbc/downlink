// "T+3h": mission-clock style time since an ISO date.
// `now` is a parameter (default: current time) so tests can control it.
export function formatRelativeTime(isoDate: string, now: number = Date.now()): string {
  const minutes = Math.max(0, Math.floor((now - new Date(isoDate).getTime()) / 60000));

  if (minutes < 60) return `T+${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `T+${hours}h`;
  return `T+${Math.floor(hours / 24)}d`;
}
