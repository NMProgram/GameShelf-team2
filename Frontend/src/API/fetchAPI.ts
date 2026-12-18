import { toError } from "../API/http";

export async function fetchAPI<T>(url: string, transform: (response: Response) => Promise<T>, options: RequestInit = {}): Promise<T> {
    const headers: Headers = new Headers(options.headers)
    const token = localStorage.getItem('token');
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(url, {...options, headers});
    if (!response.ok) {
        throw await toError(response);
    }

    return await transform(response);
}
