export interface User {
    id: number;
    username: string;
    email: string;
    role: "admin" | "user";
}

export interface LoginCredentials {
    email: string;
    password: string;
}