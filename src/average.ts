/** Returns the arithmetic mean of `values`, or 0 when it is empty. */
export const average = (values: number[]): number => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0);
