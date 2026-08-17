import { useState, useEffect, useCallback } from "react";

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        if (!url) {
            setData(null);
            setLoading(false);
            setError(null);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Error al obtener los datos");
            }

            const result = await response.json();

            setData(result);
        } catch (error) {
            console.error("Error en useFetch:", error);
             setError(error);
        } finally {
            setLoading(false);
        }
    }, [url]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        data,
        loading,
        error,
        refetch: fetchData
    };
}

export default useFetch;