import { useContext, createContext } from "react";
import type { LoginRequest, MemberResponse, RegisterRequest } from "../API/members"

export type AuthContextProps = {
    user: MemberResponse | null;
    login: (request: LoginRequest) => Promise<void>;
    register: (request: RegisterRequest) => Promise<string>;
    logout: () => void
}

export const AuthContext = createContext<AuthContextProps | null>(null);

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth may only be used in an AuthContext.");
    }

    return context;
}
