export type Account = { id: string; lastSeen: number };

/** Deletes every account not seen since `cutoff`. Returns how many it deleted. */
export function purgeInactive(accounts: Map<string, Account>, cutoff: number): number {
  let deleted = 0;

  for (const [id, account] of accounts) {
    if (account.lastSeen > cutoff) {
      accounts.delete(id);
      deleted++;
    }
  }

  return deleted;
}
