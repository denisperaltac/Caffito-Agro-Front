import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Animal,
  CreateAnimalRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const animalService = {
  // Obtener todos los animales con paginación y filtros
  getAnimals: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Animal[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Animal[]>>(
        `${API_URL}/animals?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener animales:", error);
      throw error;
    }
  },

  // Obtener un animal por RP
  getAnimalByRp: async (rp: string): Promise<Animal> => {
    try {
      const response = await axiosInstance.get<Animal>(
        `${API_URL}/animals/${rp}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener animal ${rp}:`, error);
      throw error;
    }
  },

  // Crear un nuevo animal
  createAnimal: async (animalData: CreateAnimalRequest): Promise<Animal> => {
    try {
      const response = await axiosInstance.post<Animal>(
        `${API_URL}/animals`,
        animalData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear animal:", error);
      throw error;
    }
  },

  // Actualizar un animal
  updateAnimal: async (
    rp: string,
    animalData: Partial<CreateAnimalRequest>
  ): Promise<Animal> => {
    try {
      const response = await axiosInstance.put<Animal>(
        `${API_URL}/animals/${rp}`,
        animalData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar animal ${rp}:`, error);
      throw error;
    }
  },

  // Eliminar un animal
  deleteAnimal: async (rp: string): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/animals/${rp}`);
    } catch (error) {
      console.error(`Error al eliminar animal ${rp}:`, error);
      throw error;
    }
  },

  // Obtener animales por corral
  getAnimalsByCorral: async (corralId: number): Promise<Animal[]> => {
    try {
      const response = await axiosInstance.get<Animal[]>(
        `${API_URL}/animals/corral/${corralId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener animales del corral ${corralId}:`, error);
      throw error;
    }
  },

  // Obtener animales activos
  getActiveAnimals: async (): Promise<Animal[]> => {
    try {
      const response = await axiosInstance.get<Animal[]>(
        `${API_URL}/animals/active`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener animales activos:", error);
      throw error;
    }
  },

  // Obtener estadísticas de animales
  getAnimalStats: async (): Promise<{
    total: number;
    activos: number;
    vendidos: number;
    muertos: number;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/animals/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de animales:", error);
      throw error;
    }
  },
};
