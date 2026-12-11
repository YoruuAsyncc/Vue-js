import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { authService } from "../services/authService";
import type { User, LoginCredentials } from "../types/auth";

//function untuk cek storage agar tidak null saat aplikasi baru dibuka
const getStoredUser = (): User | null => {
  try {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    localStorage.removeItem("user");
    return null;
  }
};

const getStoredToken = (): string | null => {
  try {
    const storedToken = localStorage.getItem("token");
    return storedToken;
  } catch (error) {
    localStorage.removeItem("token");
    return null;
  }
};

export const useAuthStore = defineStore("auth", () => {
  //state
  const user = ref<User | null>(getStoredUser());
  const token = ref<string | null>(getStoredToken());

  //getters
  const isAuthenticated = computed(() => {
    return Boolean(token.value);
  });

  const userRole = computed(() => {
    return user.value?.role;
  });

  //action

  function setUser(userData: User, tokenAccess: string) {
    user.value = userData;
    token.value = tokenAccess;
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenAccess);
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  async function login(credentials: LoginCredentials) {
    const response = await authService.login(credentials);
    setUser(response.user, response.token);
  }

  return {
    user,
    token,
    isAuthenticated,
    userRole,
    setUser,
    logout,
    login,
  };
});
