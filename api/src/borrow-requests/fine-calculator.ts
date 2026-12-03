/** Calculates a non-negative late fee, rounding any partial late day up to a full day. */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
    throw new RangeError('ratePerDay must be a finite, non-negative number');
  }

  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const lateDays = Math.max(
    0,
    Math.ceil((returnDate.getTime() - dueDate.getTime()) / millisecondsPerDay),
  );
  return lateDays * ratePerDay;
}
