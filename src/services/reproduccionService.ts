import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Reproduccion,
  CreateReproduccionRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const reproduccionService = {
  // Obtener todos los registros de reproducción con paginación y filtros
  getReproduccions: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Reproduccion[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Reproduccion[]>>(
        `${API_URL}/reproduccion?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener registros de reproducción:", error);
      throw error;
    }
  },

  // Obtener un registro de reproducción por ID
  getReproduccionById: async (id: number): Promise<Reproduccion> => {
    try {
      const response = await axiosInstance.get<Reproduccion>(
        `${API_URL}/reproduccion/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener registro de reproducción ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo registro de reproducción
  createReproduccion: async (
    reproduccionData: CreateReproduccionRequest
  ): Promise<Reproduccion> => {
    try {
      const response = await axiosInstance.post<Reproduccion>(
        `${API_URL}/reproduccion`,
        reproduccionData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear registro de reproducción:", error);
      throw error;
    }
  },

  // Actualizar un registro de reproducción
  updateReproduccion: async (
    id: number,
    reproduccionData: Partial<CreateReproduccionRequest>
  ): Promise<Reproduccion> => {
    try {
      const response = await axiosInstance.put<Reproduccion>(
        `${API_URL}/reproduccion/${id}`,
        reproduccionData
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al actualizar registro de reproducción ${id}:`,
        error
      );
      throw error;
    }
  },

  // Eliminar un registro de reproducción
  deleteReproduccion: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/reproduccion/${id}`);
    } catch (error) {
      console.error(`Error al eliminar registro de reproducción ${id}:`, error);
      throw error;
    }
  },

  // Obtener registros de reproducción por animal
  getReproduccionByAnimal: async (
    animalId: string
  ): Promise<Reproduccion[]> => {
    try {
      const response = await axiosInstance.get<Reproduccion[]>(
        `${API_URL}/reproduccion/animal/${animalId}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener registros de reproducción del animal ${animalId}:`,
        error
      );
      throw error;
    }
  },

  // Obtener registros de reproducción por tipo
  getReproduccionByTipo: async (
    tipo: "celo" | "inseminacion" | "nacimiento"
  ): Promise<Reproduccion[]> => {
    try {
      const response = await axiosInstance.get<Reproduccion[]>(
        `${API_URL}/reproduccion/tipo/${tipo}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener registros de reproducción del tipo ${tipo}:`,
        error
      );
      throw error;
    }
  },

  // Obtener registros de reproducción por fecha
  getReproduccionByDate: async (fecha: string): Promise<Reproduccion[]> => {
    try {
      const response = await axiosInstance.get<Reproduccion[]>(
        `${API_URL}/reproduccion/fecha/${fecha}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener registros de reproducción de la fecha ${fecha}:`,
        error
      );
      throw error;
    }
  },

  // Obtener registros de reproducción por rango de fechas
  getReproduccionByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<Reproduccion[]> => {
    try {
      const response = await axiosInstance.get<Reproduccion[]>(
        `${API_URL}/reproduccion/date-range`,
        {
          params: {
            startDate,
            endDate,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error(
        "Error al obtener registros de reproducción por rango de fechas:",
        error
      );
      throw error;
    }
  },

  // Obtener crías de un animal
  getCriasByAnimal: async (animalId: string): Promise<Reproduccion[]> => {
    try {
      const response = await axiosInstance.get<Reproduccion[]>(
        `${API_URL}/reproduccion/crias/${animalId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener crías del animal ${animalId}:`, error);
      throw error;
    }
  },

  // Obtener estadísticas de reproducción
  getReproduccionStats: async (): Promise<{
    total: number;
    porTipo: {
      celo: number;
      inseminacion: number;
      nacimiento: number;
    };
    totalCrias: number;
    ultimoRegistro: string;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/reproduccion/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de reproducción:", error);
      throw error;
    }
  },
};
