import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Dieta,
  CreateDietaRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const dietaService = {
  // Obtener todas las dietas con paginación y filtros
  getDietas: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Dieta[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Dieta[]>>(
        `${API_URL}/dietas?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener dietas:", error);
      throw error;
    }
  },

  // Obtener una dieta por ID
  getDietaById: async (id: number): Promise<Dieta> => {
    try {
      const response = await axiosInstance.get<Dieta>(
        `${API_URL}/dietas/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener dieta ${id}:`, error);
      throw error;
    }
  },

  // Crear una nueva dieta
  createDieta: async (dietaData: CreateDietaRequest): Promise<Dieta> => {
    try {
      const response = await axiosInstance.post<Dieta>(
        `${API_URL}/dietas`,
        dietaData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear dieta:", error);
      throw error;
    }
  },

  // Actualizar una dieta
  updateDieta: async (
    id: number,
    dietaData: Partial<CreateDietaRequest>
  ): Promise<Dieta> => {
    try {
      const response = await axiosInstance.put<Dieta>(
        `${API_URL}/dietas/${id}`,
        dietaData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar dieta ${id}:`, error);
      throw error;
    }
  },

  // Eliminar una dieta
  deleteDieta: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/dietas/${id}`);
    } catch (error) {
      console.error(`Error al eliminar dieta ${id}:`, error);
      throw error;
    }
  },

  // Obtener dietas por fecha
  getDietasByDate: async (fecha: string): Promise<Dieta[]> => {
    try {
      const response = await axiosInstance.get<Dieta[]>(
        `${API_URL}/dietas/fecha/${fecha}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener dietas de la fecha ${fecha}:`, error);
      throw error;
    }
  },

  // Obtener dietas por rango de fechas
  getDietasByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<Dieta[]> => {
    try {
      const response = await axiosInstance.get<Dieta[]>(
        `${API_URL}/dietas/date-range`,
        {
          params: {
            startDate,
            endDate,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener dietas por rango de fechas:", error);
      throw error;
    }
  },

  // Obtener la dieta más reciente
  getLatestDieta: async (): Promise<Dieta | null> => {
    try {
      const response = await axiosInstance.get<Dieta | null>(
        `${API_URL}/dietas/latest`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener la dieta más reciente:", error);
      throw error;
    }
  },

  // Obtener estadísticas de dietas
  getDietaStats: async (): Promise<{
    total: number;
    promedioProductosPorDieta: number;
    dietaMasReciente: string;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/dietas/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de dietas:", error);
      throw error;
    }
  },

  // Calcular costo de una dieta
  calculateDietaCost: async (
    dietaId: number
  ): Promise<{ costoTotal: number }> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/dietas/${dietaId}/cost`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al calcular costo de la dieta ${dietaId}:`, error);
      throw error;
    }
  },
};
