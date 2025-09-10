import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Corral,
  CreateCorralRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const corralService = {
  // Obtener todos los corrales con paginación y filtros
  getCorrals: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Corral[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Corral[]>>(
        `${API_URL}/corrals?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener corrales:", error);
      throw error;
    }
  },

  // Obtener un corral por ID
  getCorralById: async (id: number): Promise<Corral> => {
    try {
      const response = await axiosInstance.get<Corral>(
        `${API_URL}/corrals/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener corral ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo corral
  createCorral: async (corralData: CreateCorralRequest): Promise<Corral> => {
    try {
      const response = await axiosInstance.post<Corral>(
        `${API_URL}/corrals`,
        corralData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear corral:", error);
      throw error;
    }
  },

  // Actualizar un corral
  updateCorral: async (
    id: number,
    corralData: Partial<CreateCorralRequest>
  ): Promise<Corral> => {
    try {
      const response = await axiosInstance.put<Corral>(
        `${API_URL}/corrals/${id}`,
        corralData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar corral ${id}:`, error);
      throw error;
    }
  },

  // Eliminar un corral
  deleteCorral: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/corrals/${id}`);
    } catch (error) {
      console.error(`Error al eliminar corral ${id}:`, error);
      throw error;
    }
  },

  // Obtener corrales con animales
  getCorralsWithAnimals: async (): Promise<Corral[]> => {
    try {
      const response = await axiosInstance.get<Corral[]>(
        `${API_URL}/corrals/with-animals`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener corrales con animales:", error);
      throw error;
    }
  },

  // Obtener corrales vacíos
  getEmptyCorrals: async (): Promise<Corral[]> => {
    try {
      const response = await axiosInstance.get<Corral[]>(
        `${API_URL}/corrals/empty`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener corrales vacíos:", error);
      throw error;
    }
  },

  // Obtener corrales por dieta
  getCorralsByDieta: async (dietaId: number): Promise<Corral[]> => {
    try {
      const response = await axiosInstance.get<Corral[]>(
        `${API_URL}/corrals/dieta/${dietaId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener corrales de la dieta ${dietaId}:`, error);
      throw error;
    }
  },

  // Buscar corrales por nombre
  searchCorrals: async (nombre: string): Promise<Corral[]> => {
    try {
      const response = await axiosInstance.get<Corral[]>(
        `${API_URL}/corrals/search`,
        {
          params: { nombre },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error al buscar corrales:", error);
      throw error;
    }
  },

  // Obtener estadísticas de corrales
  getCorralStats: async (): Promise<{
    total: number;
    ocupados: number;
    vacios: number;
    capacidadPromedio: number;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/corrals/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de corrales:", error);
      throw error;
    }
  },

  // Mover animal a otro corral
  moveAnimalToCorral: async (
    animalId: string,
    corralId: number
  ): Promise<void> => {
    try {
      await axiosInstance.put(`${API_URL}/corrals/${corralId}/move-animal`, {
        animalId,
      });
    } catch (error) {
      console.error(
        `Error al mover animal ${animalId} al corral ${corralId}:`,
        error
      );
      throw error;
    }
  },
};
