import { pageCount, pageOf } from "./paging";

/** The first page of report names, 10 to a page. */
export function firstReports(names: string[]): string[] {
  return pageOf(names, 1, 10);
}

/** The label under a report list, such as "Page 2 of 5". */
export function pageLabel(page: number, total: number, size: number): string {
  return `Page ${page} of ${pageCount(total, size)}`;
}
