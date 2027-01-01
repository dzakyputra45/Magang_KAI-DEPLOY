/**
 * For transactions that take a row lock (SELECT ... FOR UPDATE) and then read before writing.
 * The reads must see what the previous lock holder committed. MySQL's default happens to do that
 * when the lock is the first statement; TiDB fixes its snapshot when the transaction starts, so the
 * waiting request would act on stale rows. READ COMMITTED behaves the same on both.
 */
export const READ_AFTER_LOCK = { isolationLevel: 'ReadCommitted' } as const;
