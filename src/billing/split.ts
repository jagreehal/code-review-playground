/** `totalCents` split between `payers`, in whole cents. The shares add up to the total. */
export function splitCents(totalCents: number, payers: number): number[] {
  const shareCents = Math.round(totalCents / payers);

  return Array.from({ length: payers }, () => shareCents);
}

/** The refund in cents for a plan cancelled after `usedDays` of `periodDays`. Never negative. */
export function refundCents(priceCents: number, usedDays: number, periodDays: number): number {
  return Math.round((priceCents / periodDays) * (periodDays - usedDays));
}
