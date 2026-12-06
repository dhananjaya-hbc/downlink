// Logbook row label, e.g. index 0 -> "ENTRY 001", index 11 -> "ENTRY 012"
export function formatEntry(index: number): string {
  return `ENTRY ${String(index + 1).padStart(3, '0')}`;
}
