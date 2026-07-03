export function gridColumns(n: number): number {
  if (n <= 1) return 1;
  if (n === 2) return 1;
  return 2;
}
