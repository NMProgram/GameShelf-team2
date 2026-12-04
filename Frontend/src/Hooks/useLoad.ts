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

    const setResult = (ignore: boolean) => (value: T) => !ignore && setValue(value);

    const logError = (ignore: boolean) => function (reason: unknown)
    {
        console.error(reason);
        !ignore && setError(reason instanceof Error ? reason.message : "An unexpected error occurred.");
    }

    const stopLoading = (ignore: boolean) => () => !ignore && setLoading(false);

    useEffect(() => 
    {
        let ignore = false;
        setLoading(true);
        setError(null);

        promise()
        .then(setResult(ignore))
        .catch(logError(ignore))
        .finally(stopLoading(ignore))

        return () => { ignore = true; }
    }, dependencies)

    return {value, loading, error}
}