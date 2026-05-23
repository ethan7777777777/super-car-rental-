export const dayMs = 24 * 60 * 60 * 1000;

export function dateRangeOverlap(startA: Date, endA: Date, startB: Date, endB: Date) {
  return startA <= endB && startB <= endA;
}

export function parseISODate(value: string) {
  return new Date(`${value}T00:00:00.000Z`);
}
