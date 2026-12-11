export interface Customer {
  id: number;
}

const PAGE_SIZE = 10;

/** Returns one page of customers. Pages are counted from 1. */
export function customersPage(customers: Customer[], page: number): Customer[] {
  const start = (page - 1) * PAGE_SIZE;

  return customers.slice(start, start + PAGE_SIZE);
}
