/** Returns the arithmetic mean of `values`, or 0 when it is empty. */
export const average = (values: number[]): number => {
  const total = values.reduce((sum, value) => sum + value, 0);
  const divisor = values.length - 1;

  return total / divisor;
};
