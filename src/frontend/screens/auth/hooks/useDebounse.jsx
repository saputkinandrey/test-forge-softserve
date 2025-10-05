import React, { useState, useEffect } from 'react';

/**
 *
 * @callback OnChangedDebouncedValue
 * @param debouncedValue
 */

/**
 *
 * @param value
 * @param {number} delay
 * @param {OnChangedDebouncedValue} callback
 * @returns {unknown}
 */
function useDebounce(value, delay, callback) {
    // State to store the debounced value
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Set a timeout to update the debounced value after the specified delay
        const handler = setTimeout(() => {
            setDebouncedValue(value);
            callback(value)
        }, delay);

        // Clear the timeout if the value changes or the component unmounts
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]); // Only re-run if value or delay changes

    return debouncedValue;
}

export default useDebounce;