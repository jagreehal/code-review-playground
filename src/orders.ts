export interface Order {
  id: number;
}

const PAGE_SIZE = 10;

/** Returns one page of orders. Pages are counted from 1. */
export function ordersPage(orders: Order[], page: number): Order[] {
  const start = (page - 1) * PAGE_SIZE;

  return orders.slice(start, start + PAGE_SIZE);
}
