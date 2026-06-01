/**
 * Function to calculate reward points based on transaction amount
 * @param {number} amount - The transaction amount
 * @returns {number} The calculated reward points
 */
export const calculateRewardPoints = (amount) => {
    if (typeof amount !== 'number' || amount < 0) {
        return 0; // Invalid amount, return 0 points
    }

    let points = 0;

    if (amount > 50 && amount <= 100) {
        // 1 point per dollar over 50
        points += amount - 50;
    }

    if (amount > 100) {
        // 1 point per dollar for the first 50 dollars (50 points)
        points += 50;
        // 2 points per dollar over 100
        points += (amount - 100) * 2;
    }

    return points;
};
