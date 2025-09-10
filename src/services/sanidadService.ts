import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Sanidad,
  CreateSanidadRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const sanidadService = {
  // Obtener todos los registros de sanidad con paginación y filtros
  getSanidads: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Sanidad[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Sanidad[]>>(
        `${API_URL}/sanidad?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener registros de sanidad:", error);
      throw error;
    }
  },

  // Obtener un registro de sanidad por ID
  getSanidadById: async (id: number): Promise<Sanidad> => {
    try {
      const response = await axiosInstance.get<Sanidad>(
        `${API_URL}/sanidad/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener registro de sanidad ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo registro de sanidad
  createSanidad: async (
    sanidadData: CreateSanidadRequest
  ): Promise<Sanidad> => {
    try {
      const response = await axiosInstance.post<Sanidad>(
        `${API_URL}/sanidad`,
        sanidadData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear registro de sanidad:", error);
      throw error;
    }
  },

  // Actualizar un registro de sanidad
  updateSanidad: async (
    id: number,
    sanidadData: Partial<CreateSanidadRequest>
  ): Promise<Sanidad> => {
    try {
      const response = await axiosInstance.put<Sanidad>(
        `${API_URL}/sanidad/${id}`,
        sanidadData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar registro de sanidad ${id}:`, error);
      throw error;
    }
  },

  // Eliminar un registro de sanidad
  deleteSanidad: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/sanidad/${id}`);
    } catch (error) {
      console.error(`Error al eliminar registro de sanidad ${id}:`, error);
      throw error;
    }
  },

  // Obtener registros de sanidad por animal
  getSanidadByAnimal: async (animalId: string): Promise<Sanidad[]> => {
    try {
      const response = await axiosInstance.get<Sanidad[]>(
        `${API_URL}/sanidad/animal/${animalId}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener registros de sanidad del animal ${animalId}:`,
        error
      );
      throw error;
    }
  },

  // Obtener registros de sanidad por tipo
  getSanidadByTipo: async (
    tipo: "aftosa" | "tuberculina" | "brucelosis"
  ): Promise<Sanidad[]> => {
    try {
      const response = await axiosInstance.get<Sanidad[]>(
        `${API_URL}/sanidad/tipo/${tipo}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener registros de sanidad del tipo ${tipo}:`,
        error
      );
      throw error;
    }
  },

  // Obtener registros de sanidad por fecha
  getSanidadByDate: async (fecha: string): Promise<Sanidad[]> => {
    try {
      const response = await axiosInstance.get<Sanidad[]>(
        `${API_URL}/sanidad/fecha/${fecha}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener registros de sanidad de la fecha ${fecha}:`,
        error
      );
      throw error;
    }
  },

  // Obtener registros de sanidad por rango de fechas
  getSanidadByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<Sanidad[]> => {
    try {
      const response = await axiosInstance.get<Sanidad[]>(
        `${API_URL}/sanidad/date-range`,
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
        "Error al obtener registros de sanidad por rango de fechas:",
        error
      );
      throw error;
    }
  },

  // Obtener estadísticas de sanidad
  getSanidadStats: async (): Promise<{
    total: number;
    porTipo: {
      aftosa: number;
      tuberculina: number;
      brucelosis: number;
    };
    ultimoRegistro: string;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/sanidad/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de sanidad:", error);
      throw error;
    }
  },
};
