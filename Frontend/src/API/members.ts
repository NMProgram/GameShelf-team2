import { fetchAPI } from "./fetchAPI";
import { baseUrl } from "./http";

export type RegisterRequest = {
    id: string,
    name: string,
    email: string,
    password: string
};

export type LoginRequest = {
    email: string,
    password: string
};

type RoleResponse = {
    name: string
}

export type MemberResponse = {
    name: string;
    email: string;
    role: RoleResponse
}

type LoginResponse = {   
    member: MemberResponse
    token: string;
}

export async function addMember(member: RegisterRequest)
{
    return await fetchAPI(
        `${baseUrl}/api/members`,
        async response => await response.text(),
        {
            method: "POST", 
            headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(member)
        }
    )
}

export async function loginMember(member: LoginRequest): Promise<LoginResponse>
{
    return await fetchAPI(
        `${baseUrl}/api/members/login`,
        async response => await response.json(),
        {
            method: "POST", 
            headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(member)
        }
    )
}
