import axiosInstance, { API_URL } from "../config/axiosConfig";
import {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
} from "../types/caffitoAgro";

export const authService = {
  // Iniciar sesión
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    try {
      const response = await axiosInstance.post<AuthResponse>(
        `${API_URL}/auth/login`,
        credentials
      );

      // Guardar tokens en localStorage
      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);

      return response.data;
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      throw error;
    }
  },

  // Registrarse
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await axiosInstance.post<AuthResponse>(
        `${API_URL}/auth/register`,
        userData
      );

      // Guardar tokens en localStorage
      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);

      return response.data;
    } catch (error) {
      console.error("Error al registrarse:", error);
      throw error;
    }
  },

  // Cerrar sesión
  logout: async (): Promise<void> => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        await axiosInstance.post(`${API_URL}/auth/logout`, {
          refreshToken,
        });
      }
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    } finally {
      // Limpiar tokens del localStorage
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
  },

  // Renovar token
  refreshToken: async (): Promise<AuthResponse> => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        throw new Error("No hay refresh token disponible");
      }

      const response = await axiosInstance.post<AuthResponse>(
        `${API_URL}/auth/refresh`,
        { refreshToken }
      );

      // Actualizar tokens en localStorage
      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);

      return response.data;
    } catch (error) {
      console.error("Error al renovar token:", error);
      // Si falla la renovación, limpiar tokens
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      throw error;
    }
  },

  // Obtener perfil del usuario actual
  getProfile: async (): Promise<User> => {
    try {
      const response = await axiosInstance.get<User>(`${API_URL}/auth/profile`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener perfil:", error);
      throw error;
    }
  },

  // Verificar si el usuario está autenticado
  isAuthenticated: (): boolean => {
    const accessToken = localStorage.getItem("accessToken");
    return !!accessToken;
  },

  // Obtener token de acceso
  getAccessToken: (): string | null => {
    return localStorage.getItem("accessToken");
  },

  // Obtener refresh token
  getRefreshToken: (): string | null => {
    return localStorage.getItem("refreshToken");
  },
};
