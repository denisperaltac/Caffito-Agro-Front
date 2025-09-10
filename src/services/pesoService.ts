import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Peso,
  CreatePesoRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const pesoService = {
  // Obtener todos los pesos con paginación y filtros
  getPesos: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Peso[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Peso[]>>(
        `${API_URL}/pesos?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener pesos:", error);
      throw error;
    }
  },

  // Obtener un peso por ID
  getPesoById: async (id: number): Promise<Peso> => {
    try {
      const response = await axiosInstance.get<Peso>(`${API_URL}/pesos/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener peso ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo peso
  createPeso: async (pesoData: CreatePesoRequest): Promise<Peso> => {
    try {
      const response = await axiosInstance.post<Peso>(
        `${API_URL}/pesos`,
        pesoData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear peso:", error);
      throw error;
    }
  },

  // Actualizar un peso
  updatePeso: async (
    id: number,
    pesoData: Partial<CreatePesoRequest>
  ): Promise<Peso> => {
    try {
      const response = await axiosInstance.put<Peso>(
        `${API_URL}/pesos/${id}`,
        pesoData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar peso ${id}:`, error);
      throw error;
    }
  },

  // Eliminar un peso
  deletePeso: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/pesos/${id}`);
    } catch (error) {
      console.error(`Error al eliminar peso ${id}:`, error);
      throw error;
    }
  },

  // Obtener pesos por animal
  getPesosByAnimal: async (animalId: string): Promise<Peso[]> => {
    try {
      const response = await axiosInstance.get<Peso[]>(
        `${API_URL}/pesos/animal/${animalId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener pesos del animal ${animalId}:`, error);
      throw error;
    }
  },

  // Obtener el último peso de un animal
  getLastPesoByAnimal: async (animalId: string): Promise<Peso | null> => {
    try {
      const response = await axiosInstance.get<Peso | null>(
        `${API_URL}/pesos/animal/${animalId}/last`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener último peso del animal ${animalId}:`,
        error
      );
      throw error;
    }
  },

  // Obtener estadísticas de pesos
  getPesoStats: async (): Promise<{
    promedioPeso: number;
    gananciaPromedio: number;
    totalRegistros: number;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/pesos/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de pesos:", error);
      throw error;
    }
  },

  // Obtener pesos por rango de fechas
  getPesosByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<Peso[]> => {
    try {
      const response = await axiosInstance.get<Peso[]>(
        `${API_URL}/pesos/date-range`,
        {
          params: {
            startDate,
            endDate,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener pesos por rango de fechas:", error);
      throw error;
    }
  },
};
