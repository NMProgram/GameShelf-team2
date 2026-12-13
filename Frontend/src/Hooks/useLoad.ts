import { useState, useEffect } from "react";

type LoadResult<T> = {
    value: T | null, 
    loading: boolean, 
    error: string | null 
}

/**
 * Hook for fulfilling a promise through a React effect.
 * @param promise The promise to fulfill.
 * @param dependencies The dependencies used for triggering a render.
 * @returns The result of the current promise.
 */
export default function useLoad<T>(promise: () => Promise<T>, dependencies: unknown[] = []): LoadResult<T>
{
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [value, setValue] = useState<T | null>(null);

    useEffect(() => 
    {
        let ignore = false;
        async function run() {
            setLoading(true);
            setError(null);
            try {
                const result = await promise();
                if (!ignore) setValue(result);
            }
            catch (err) {
                console.error(err);
                if (!ignore) setError(err instanceof Error ? err.message : "An unexpected error occurred.")
            }
            finally {
                if (!ignore) setLoading(false);
            }
        }

        run();

        return () => { ignore = true; }
    }, dependencies)

    return {value, loading, error}
}
