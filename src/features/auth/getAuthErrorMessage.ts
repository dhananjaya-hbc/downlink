// Turns an RTK Query error into text a user can understand.
export function getAuthErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const { status } = error as { status: number | string };
    if (status === 400) return 'Invalid username or password';
    // TODO (your turn): when status === 'FETCH_ERROR' (no internet), return a message
    // in Downlink style, e.g. mentioning that the downlink is lost.
  }
  return 'Something went wrong. Please try again.';
}
