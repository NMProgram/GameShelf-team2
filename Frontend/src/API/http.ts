export const baseUrl = import.meta.env.VITE_API_URL ?? ""

export async function toError(response: Response): Promise<Error>
{
    try {
        const problem: { title?: string } = await response.json();
        if (problem.title)
        {
            return new Error(problem.title)
        }
    }
    catch { 
        return new Error(`Catch: Request failed with status ${response.status}`)
    }
    return new Error(`Request failed with status ${response.status}`)
}