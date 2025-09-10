import axiosInstance from "../config/axiosConfig";
import { API_URL } from "../constants/api";
import {
  Producto,
  CreateProductoRequest,
  ApiResponse,
  PaginationParams,
  FilterParams,
  SortParams,
} from "../types/caffitoAgro";

export const productoService = {
  // Obtener todos los productos con paginación y filtros
  getProductos: async (
    pagination?: PaginationParams,
    filters?: FilterParams,
    sort?: SortParams
  ): Promise<ApiResponse<Producto[]>> => {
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

      const response = await axiosInstance.get<ApiResponse<Producto[]>>(
        `${API_URL}/productos?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener productos:", error);
      throw error;
    }
  },

  // Obtener un producto por ID
  getProductoById: async (id: number): Promise<Producto> => {
    try {
      const response = await axiosInstance.get<Producto>(
        `${API_URL}/productos/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error al obtener producto ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo producto
  createProducto: async (
    productoData: CreateProductoRequest
  ): Promise<Producto> => {
    try {
      const response = await axiosInstance.post<Producto>(
        `${API_URL}/productos`,
        productoData
      );
      return response.data;
    } catch (error) {
      console.error("Error al crear producto:", error);
      throw error;
    }
  },

  // Actualizar un producto
  updateProducto: async (
    id: number,
    productoData: Partial<CreateProductoRequest>
  ): Promise<Producto> => {
    try {
      const response = await axiosInstance.put<Producto>(
        `${API_URL}/productos/${id}`,
        productoData
      );
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar producto ${id}:`, error);
      throw error;
    }
  },

  // Eliminar un producto
  deleteProducto: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`${API_URL}/productos/${id}`);
    } catch (error) {
      console.error(`Error al eliminar producto ${id}:`, error);
      throw error;
    }
  },

  // Buscar productos por nombre
  searchProductos: async (nombre: string): Promise<Producto[]> => {
    try {
      const response = await axiosInstance.get<Producto[]>(
        `${API_URL}/productos/search`,
        {
          params: { nombre },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error al buscar productos:", error);
      throw error;
    }
  },

  // Obtener productos por proveedor
  getProductosByProveedor: async (proveedor: string): Promise<Producto[]> => {
    try {
      const response = await axiosInstance.get<Producto[]>(
        `${API_URL}/productos/proveedor/${proveedor}`
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error al obtener productos del proveedor ${proveedor}:`,
        error
      );
      throw error;
    }
  },

  // Obtener estadísticas de productos
  getProductoStats: async (): Promise<{
    total: number;
    precioPromedio: number;
    proveedoresUnicos: number;
  }> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/productos/stats`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener estadísticas de productos:", error);
      throw error;
    }
  },

  // Obtener productos más caros
  getProductosMasCaros: async (limit: number = 10): Promise<Producto[]> => {
    try {
      const response = await axiosInstance.get<Producto[]>(
        `${API_URL}/productos/mas-caros`,
        {
          params: { limit },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener productos más caros:", error);
      throw error;
    }
  },
};
