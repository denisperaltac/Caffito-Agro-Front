import React, { useState, useEffect } from "react";
import { dietaService, productoService } from "../services";
import {
  Dieta,
  CreateDietaRequest,
  Producto,
  PaginationParams,
  FilterParams,
} from "../types/caffitoAgro";
import { BiPlus, BiSearch, BiFilter } from "react-icons/bi";
import DietModal from "../components/agro/DietModal";
import DietTable from "../components/agro/DietTable";

const DietsPage: React.FC = () => {
  const [diets, setDiets] = useState<Dieta[]>([]);
  const [products, setProducts] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDiet, setEditingDiet] = useState<Dieta | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterParams>({});
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    limit: 10,
  });
  const [total, setTotal] = useState(0);

  const loadDiets = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = { ...filters };
      if (searchTerm) {
        currentFilters.fecha = searchTerm;
      }

      const response = await dietaService.getDietas(pagination, currentFilters);
      setDiets(response.data);
      setTotal(response.total);
    } catch (err) {
      setError("Error al cargar las dietas");
      console.error("Error loading diets:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await productoService.getProductos({
        page: 0,
        limit: 1000,
      });
      setProducts(response.data);
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  useEffect(() => {
    loadDiets();
    loadProducts();
  }, [pagination, filters]);

  const handleCreateDiet = async (dietData: CreateDietaRequest) => {
    try {
      await dietaService.createDieta(dietData);
      await loadDiets();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error creating diet:", err);
      throw err;
    }
  };

  const handleUpdateDiet = async (
    id: number,
    dietData: Partial<CreateDietaRequest>
  ) => {
    try {
      await dietaService.updateDieta(id, dietData);
      await loadDiets();
      setIsModalOpen(false);
      setEditingDiet(null);
    } catch (err) {
      console.error("Error updating diet:", err);
      throw err;
    }
  };

  const handleDeleteDiet = async (id: number) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta dieta?")) {
      try {
        await dietaService.deleteDieta(id);
        await loadDiets();
      } catch (err) {
        console.error("Error deleting diet:", err);
        setError("Error al eliminar la dieta");
      }
    }
  };

  const handleEditDiet = (diet: Dieta) => {
    setEditingDiet(diet);
    setIsModalOpen(true);
  };

  const handleNewDiet = () => {
    setEditingDiet(null);
    setIsModalOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadDiets();
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handlePageChange = (newPage: number) => {
    setPagination((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  const handlePageSizeChange = (newLimit: number) => {
    setPagination((prev) => ({
      ...prev,
      limit: newLimit,
      page: 0,
    }));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dietas</h1>
          <p className="text-gray-600 mt-1">
            Gestiona las dietas y sus recetas
          </p>
        </div>
        <button
          onClick={handleNewDiet}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <BiPlus className="h-5 w-5" />
          Nueva Dieta
        </button>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <form onSubmit={handleSearch} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar por fecha
            </label>
            <div className="relative">
              <BiSearch className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha desde
            </label>
            <input
              type="date"
              value={filters.fechaDesde || ""}
              onChange={(e) =>
                handleFilterChange("fechaDesde", e.target.value || undefined)
              }
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha hasta
            </label>
            <input
              type="date"
              value={filters.fechaHasta || ""}
              onChange={(e) =>
                handleFilterChange("fechaHasta", e.target.value || undefined)
              }
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <BiFilter className="h-5 w-5" />
            Filtrar
          </button>
        </form>
      </div>

      {/* Tabla de dietas */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <DietTable
        diets={diets}
        loading={loading}
        onEdit={handleEditDiet}
        onDelete={handleDeleteDiet}
        pagination={pagination}
        total={total}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Modal */}
      <DietModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingDiet(null);
        }}
        onSubmit={
          editingDiet
            ? (data) => handleUpdateDiet(editingDiet.id, data)
            : handleCreateDiet
        }
        diet={editingDiet}
        products={products}
      />
    </div>
  );
};

export default DietsPage;
