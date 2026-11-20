export const baseUrl = "http://localhost:5048"

export async function toError(response: Response): Promise<Error>
{
    try {
        const problem: { title?: string } = await response.json();
        if (problem.title)
        {
            return new Error(problem.title)
        }
    }
    catch { }
    return new Error(`Request failed with status ${response.status}`)
}