import { useState, useEffect } from "react";

export default function useFetch<T>(load: () => Promise<T>, deps: unknown[]): { data: T | null, error: string | null, loading: boolean }
{
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let ignore = false;
        async function run()
        {
            setLoading(true)
            setError(null)
            try
            {
                const result = await load();
                if (!ignore) setData(result)
                
            }
            catch (err)
            {
                console.error(err)
                if (!ignore) setError(err instanceof Error ? err.message : "Could not load the data.")
            }
            finally
            {
                if (!ignore) setLoading(false)
            }
        }

        run()

        return () => { ignore = true; }
    }, deps)

    return { data, error, loading }
}