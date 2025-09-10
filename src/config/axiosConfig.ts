import axios from "axios";
import { authService } from "../services/authService";

const axiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/plain, */*",
  },
  timeout: 10000,
});

// Interceptor para agregar el token a las peticiones
axiosInstance.interceptors.request.use(
  (config) => {
    const token = authService.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Error en la petición:", error);
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de autenticación
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.error("Error en la respuesta:", error);

    if (error.response?.status === 401) {
      // Intentar renovar el token
      try {
        await authService.refreshToken();
        // Reintentar la petición original
        return axiosInstance.request(error.config);
      } catch (refreshError) {
        // Si falla la renovación, hacer logout
        authService.logout();
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    }

    return Promise.reject(error);
  }
);

export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";
export default axiosInstance;
