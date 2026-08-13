import { sleep } from './sleep';

/** Calls `fn` until it resolves, retrying up to `attempts` times with exponential backoff. */
export async function retry<T>(
  fn: (attempt: number) => Promise<T>,
  attempts = 3,
  baseDelayMs = 100,
): Promise<T> {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new RangeError(`retry: attempts must be a positive integer, got ${attempts}`);
  }
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        await sleep(baseDelayMs * 2 ** (attempt - 1));
      }
    }
  }
  throw lastError;
}
