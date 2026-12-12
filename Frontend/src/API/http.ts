export const baseUrl = import.meta.env.VITE_API_URL

if (!baseUrl)
{
    throw new Error("No API URL was specificied in the Dockerfile.");
}

export const toError = (response: Response): Promise<Error> => response.json()
    .then((problem) => new Error(problem.message ?? `Request failed with status ${response.status}`))
    .catch((reason) => new Error(`Request failed with status ${response.status}: ${reason}`))
