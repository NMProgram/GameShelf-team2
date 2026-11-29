import { useState, useEffect } from "react";

export default function useLoad<T>(promise: () => Promise<T>, deps: unknown[] = [])
{
    const [loading, setLoading] = useState<boolean>();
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
    }, deps)

    return {value, loading, error}
}