/** Page `n` of the customers, counted from 1, ten to a page. */
export const customersPage = <T>(customers: T[], n: number): T[] => customers.slice((n - 1) * 10, n * 10);
