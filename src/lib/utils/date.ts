export function formatDate(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString('ko-KR');
}
