import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  HistorialDieta,
  CreateHistorialDietaRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const historialDietaService = {
  // Obtener todo el historial de dietas con paginación y filtros
  getHistorialDietas: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<HistorialDieta[]>> => {
    try {
      const params = new URLSearchParams();

      if (pagination) {
        if (pagination.page !== undefined)
          params.append("page", pagination.page.toString());
        if (pagination.limit !== undefined)
          params.append("limit", pagination.limit.toString());
      }

      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            params.append(key, value.toString());
          }
        });
      }

      if (sort) {
        if (sort.field) params.append("sort", sort.field);
        if (sort.order) params.append("order", sort.order);
      }

      const response = await axiosInstance.get<ApiResponse<HistorialDieta[]>>(
        `${API_URL}/historial-dietas?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener historial de dietas:", error);
      throw error;
    }
  },

  // Obtener un registro del historial por ID
  getHistorialDietaById: async (id: number): Promise<HistorialDieta> => {
    try {
      const response = await axiosInstance.get<HistorialDieta>(
        `${API_URL}/historial-dietas/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener registro del historial ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo registro en el historial
  createHistorialDieta: async (
    historialData: CreateHistorialDietaRequest
  ): Promise<HistorialDieta> => {
    try {
      const response = await axiosInstance.post<HistorialDieta>(
        `${API_URL}/historial-dietas`,
        historialData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear registro en el historial:", error);
      throw error;
    }
  },

  // Actualizar un registro del historial
  updateHistorialDieta: async (
    id: number,
    historialData: Partial<CreateHistorialDietaRequest>
  ): Promise<HistorialDieta> => {
    try {
      const response = await axiosInstance.put<HistorialDieta>(
        `${API_URL}/historial-dietas/${id}`,
        historialData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar registro del historial ${id}:`, error);
      throw error;
    }
  },

  // Eliminar un registro del historial
  deleteHistorialDieta: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/historial-dietas/${id}`);
    } catch (error) {
      console.error(`Error al eliminar registro del historial ${id}:`, error);
      throw error;
    }
  },

  // Obtener historial por corral
  getHistorialByCorral: async (corralId: number): Promise<HistorialDieta[]> => {
    try {
      const response = await axiosInstance.get<HistorialDieta[]>(
        `${API_URL}/historial-dietas/corral/${corralId}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener historial del corral ${corralId}:`,
        error
      );
      throw error;
    }
  },

  // Obtener historial por dieta
  getHistorialByDieta: async (dietaId: number): Promise<HistorialDieta[]> => {
    try {
      const response = await axiosInstance.get<HistorialDieta[]>(
        `${API_URL}/historial-dietas/dieta/${dietaId}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener historial de la dieta ${dietaId}:`,
        error
      );
      throw error;
    }
  },

  // Obtener historial por fecha
  getHistorialByDate: async (fecha: string): Promise<HistorialDieta[]> => {
    try {
      const response = await axiosInstance.get<HistorialDieta[]>(
        `${API_URL}/historial-dietas/fecha/${fecha}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener historial de la fecha ${fecha}:`, error);
      throw error;
    }
  },

  // Obtener historial por rango de fechas
  getHistorialByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<HistorialDieta[]> => {
    try {
      const response = await axiosInstance.get<HistorialDieta[]>(
        `${API_URL}/historial-dietas/date-range`,
        {
          params: {
            startDate,
            endDate,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener historial por rango de fechas:", error);
      throw error;
    }
  },

  // Obtener el historial más reciente de un corral
  getLatestHistorialByCorral: async (
    corralId: number
  ): Promise<HistorialDieta | null> => {
    try {
      const response = await axiosInstance.get<HistorialDieta | null>(
        `${API_URL}/historial-dietas/corral/${corralId}/latest`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener historial más reciente del corral ${corralId}:`,
        error
      );
      throw error;
    }
  },

  // Obtener estadísticas del historial
  getHistorialStats: async (): Promise<{
    total: number;
    corralesConHistorial: number;
    dietasMasUsadas: Array<{ dietaId: number; count: number }>;
    ultimoRegistro: string;
  }> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/historial-dietas/stats`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas del historial:", error);
      throw error;
    }
  },
};
