import { useState } from "react";
import * as authAPI from "../API/members"
import type { LoginRequest, MemberResponse } from "../API/members"
import { AuthContext } from "../Hooks/useAuth";

export default function AuthProvider(props: {children: React.ReactNode})
{
    const [user, setUser] = useState<MemberResponse | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    async function login(request: LoginRequest): Promise<void> {
        const response = await authAPI.loginMember(request);
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.member));
        setUser(response.member);
    }

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, register: authAPI.addMember, logout }}>
            {props.children}
        </AuthContext.Provider>
    )
}
