
/**
 * A simple logger utility to log info and error messages with a consistent format.
 */
export const logger = {
    info: (message, data = '') => {
        console.log(`[INFO]: ${message}`, data);
    },
    error: (message, data = '') => {
        console.error(`[ERROR]: ${message}`, data);
    }
};
