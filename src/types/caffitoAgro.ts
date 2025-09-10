// Tipos para Caffito Agro

export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Animal {
  rp: string; // Identificador único
  dietaId?: number;
  pesoId?: number;
  nacimiento: string;
  madre?: string;
  padre?: string;
  sanidadId?: number;
  baja: "muerto" | "venta" | "activo";
  corralId?: number;
  createdAt: string;
  updatedAt: string;
  // Relaciones
  Dieta?: Dieta;
  Corral?: Corral;
}

export interface Peso {
  id: number;
  fecha: string;
  kg: number;
  ganancia: number;
  animalId: string; // FK a Animal.rp
  createdAt: string;
  updatedAt: string;
  // Relaciones
  Animal?: Animal;
}

export interface Producto {
  id: number;
  nombre: string;
  proveedor: string;
  precio: number;
  createdAt: string;
  updatedAt: string;
}

export interface Dieta {
  id: number;
  fecha: string;
  receta: RecetaItem[];
  createdAt: string;
  updatedAt: string;
}

export interface RecetaItem {
  productoId: number;
  cantidad: string;
  valorEnergetico: string;
  materiaSeca: string;
}

export interface Sanidad {
  id: number;
  fecha: string;
  tipo: "aftosa" | "tuberculina" | "brucelosis";
  animalId: string; // FK a Animal.rp
  createdAt: string;
  updatedAt: string;
  // Relaciones
  Animal?: Animal;
}

export interface Reproduccion {
  id: number;
  animalId: string; // FK a Animal.rp
  fecha: string;
  tipo: "celo" | "inseminacion" | "nacimiento";
  tipoInseminacion?: "toro" | "inseminacion_artificial";
  nombreInseminacion?: string;
  fechaNacimiento?: string;
  animalCriaId?: string; // FK a Animal.rp (relación con cría)
  createdAt: string;
  updatedAt: string;
  // Relaciones
  Animal?: Animal;
  AnimalCria?: Animal;
}

export interface HistorialDieta {
  id: number;
  corralId: number; // FK a Corral.id
  fecha: string;
  dietaId: number; // FK a Dieta.id
  createdAt: string;
  updatedAt: string;
  // Relaciones
  Corral?: Corral;
  Dieta?: Dieta;
}

export interface Corral {
  id: number;
  nombreCorral: string;
  dietaId?: number; // FK a Dieta.id
  createdAt: string;
  updatedAt: string;
  // Relaciones
  Dieta?: Dieta;
  Animales?: Animal[];
}

// Tipos para respuestas de la API
export interface ApiResponse<T> {
  data: T;
  total: number;
  page?: number;
  limit?: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface FilterParams {
  [key: string]: any;
}

export interface SortParams {
  field?: string;
  order?: "ASC" | "DESC";
}

// Tipos para autenticación
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "user";
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Tipos para formularios
export interface CreateAnimalRequest {
  rp: string;
  dietaId?: number;
  nacimiento: string;
  madre?: string;
  padre?: string;
  baja: "muerto" | "venta" | "activo";
  corralId?: number;
}

export interface CreatePesoRequest {
  fecha: string;
  kg: number;
  ganancia: number;
  animalId: string;
}

export interface CreateProductoRequest {
  nombre: string;
  proveedor: string;
  precio: number;
}

export interface CreateDietaRequest {
  fecha: string;
  receta: RecetaItem[];
}

export interface CreateSanidadRequest {
  fecha: string;
  tipo: "aftosa" | "tuberculina" | "brucelosis";
  animalId: string;
}

export interface CreateReproduccionRequest {
  animalId: string;
  fecha: string;
  tipo: "celo" | "inseminacion" | "nacimiento";
  tipoInseminacion?: "toro" | "inseminacion_artificial";
  nombreInseminacion?: string;
  fechaNacimiento?: string;
  animalCriaId?: string;
}

export interface CreateCorralRequest {
  nombreCorral: string;
  dietaId?: number;
}

export interface CreateHistorialDietaRequest {
  corralId: number;
  fecha: string;
  dietaId: number;
}
