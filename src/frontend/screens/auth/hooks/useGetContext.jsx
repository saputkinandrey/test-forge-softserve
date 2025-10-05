import {view} from "@forge/bridge";
import {useEffect, useState} from "react";

/**
 *
 * @returns {FullContext}
 */
function useGetContext() {
    const [context, setContext] = useState(null);
    useEffect(() => {
        const getContext = async() => {
            const context = await view.getContext();
            setContext(context);
        }
        getContext();
    }, []);
    return context;
}

export default useGetContext;