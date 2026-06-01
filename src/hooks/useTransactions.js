import { useEffect, useState } from "react";
import { fetchTransactions } from "../services/transactionService";
import { logger } from "../utils/logger";

/**
 * Custom hook to fetch and manage transactions data.
 * @returns object containing loading state, error message, and transactions data.
 */
export const useTransactions = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [data, setData] = useState([]);
    console.log("useTransactions called");
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                logger.info("fetching transactions...");
                const res = await fetchTransactions();
                setData(res);
            } catch (err) {
                setError(err.message || 'Something went wrong!');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return {
        loading,
        error,
        data,
    };
};
