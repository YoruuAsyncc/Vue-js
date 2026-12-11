import { api } from "./api";
import type { User, LoginCredentials } from "../types/auth";

interface LoginResponse {
  user: User;
  token: string;
}

export const authService = {
  async login(credentials: LoginCredentials) {
    const response = await api.get<User[]>("/users", {
      params: {
        email: credentials.email,
        password: credentials.password,
      },
    });

    const user = response.data[0];

    if (!user) {
      throw new Error("Email atau password salah");
    }
    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token: `mock-token-${user.id}-${Date.now()}`,
    } satisfies LoginResponse;
  },
};
