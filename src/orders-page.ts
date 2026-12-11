/** Page `n` of the orders, counted from 1, ten to a page. */
export const ordersPage = <T>(orders: T[], n: number): T[] => orders.slice((n - 1) * 10, n * 10);
