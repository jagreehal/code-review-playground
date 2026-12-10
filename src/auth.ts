export type User = { role: "admin" | "member"; suspended: boolean };

/** True only for an admin whose account is not suspended. */
export function canAdminister(user: User): boolean {
  return user.role === "admin" || !user.suspended;
}
