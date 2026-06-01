import { calculateRewardPoints } from "./rewardPointsCalculator";

/**
 * Groups transactions by customer ID and calculates aggregated metrics.
 * @param {*} transactions Array of transaction objects to be grouped and aggregated.
 * @returns An object where each key is a customer ID and the value contains aggregated transaction data for that customer, including total amount, total reward points, number of transactions, and monthly breakdown of transactions.
 */
export const groupTransactionsByCustomerId = ((transactions) => {
    const result = {};

    transactions.forEach(transaction => {
        if (!result[transaction.customerId]) {
            result[transaction.customerId] = {
                customerId: transaction.customerId,
                totalAmount: 0,
                totalRewardPoints: 0,
                numberOfTransactions: 0,
                monthlyTransactions: {}
            };
        }

        result[transaction.customerId].totalAmount += transaction.amount;
        result[transaction.customerId].numberOfTransactions += 1;

        const rewardpoints = calculateRewardPoints(transaction.amount);

        result[transaction.customerId].totalRewardPoints += rewardpoints;

        const month = new Date(transaction.transactionDate).toLocaleString('default', { month: 'long', year: 'numeric' });

        if (!result[transaction.customerId]?.monthlyTransactions[month]) {
            result[transaction.customerId].monthlyTransactions[month] = {
                transactions: [],
                numberOfTransactions: 0,
                totalAmount: 0,
                totalRewardPoints: 0
            };
        }

        result[transaction.customerId].monthlyTransactions[month].numberOfTransactions += 1;
        result[transaction.customerId].monthlyTransactions[month].transactions.push(transaction);
        result[transaction.customerId].monthlyTransactions[month].totalAmount += transaction.amount;
        result[transaction.customerId].monthlyTransactions[month].totalRewardPoints += rewardpoints;

    });

    return result;
});
