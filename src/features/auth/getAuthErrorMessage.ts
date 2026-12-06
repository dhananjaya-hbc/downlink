// Turns an RTK Query error into text a user can understand.
export function getAuthErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const { status } = error as { status: number | string };
    if (status === 400) return 'Invalid username or password';
    // FETCH_ERROR = the request never reached the server (no internet)
    if (status === 'FETCH_ERROR')
      return 'Downlink lost. Check your connection and try again.';
  }
  return 'Something went wrong. Please try again.';
}
