// Exportar todos los servicios de Caffito Agro
export { authService } from "./authService";
export { animalService } from "./animalService";
export { pesoService } from "./pesoService";
export { productoService } from "./productoService";
export { dietaService } from "./dietaService";
export { sanidadService } from "./sanidadService";
export { reproduccionService } from "./reproduccionService";
export { corralService } from "./corralService";
export { historialDietaService } from "./historialDietaService";

// Exportar servicios legacy (mantener para compatibilidad si es necesario)
export { authService as legacyAuthService } from "./authService";
