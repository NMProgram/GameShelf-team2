import { useState, useEffect } from "react";

export default function useFetch<T>(load: () => Promise<T>, deps: unknown[]): T | null
{
    const [data, setData] = useState<T | null>(null);

    useEffect(() => {
        async function run()
        {
            try
            {
                const result = await load();
                setData(result)
            }
            catch (err)
            {
                console.error(err)
            }
        }

        run()
    }, deps)

    return data
}