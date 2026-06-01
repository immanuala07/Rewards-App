import { mockTransactions } from "../common/mockTransactions";
import { logger } from "../utils/logger";

/**
 * Fetches recent transactions with an optional delay.
 * @param delay - Time in milliseconds to simulate network latency (default: 1000ms)
 * @returns A promise that resolves to an array of recent transactions.
 */
export const fetchTransactions = async (delay = 500) => {
  logger.info("Calling fetchTransactions Service");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(mockTransactions);
      } catch (err) {
        logger.error("fetchTransactions service error : ", err);
        reject(err);
      }
    }, delay);
  });
};
