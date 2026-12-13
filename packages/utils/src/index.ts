export function add(a: number, b: number): number {
  return a + b;
}
export function formatTime(t: number): string {
  return new Date(t).toISOString();
}
