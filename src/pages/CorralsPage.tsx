import React, { useState, useEffect } from "react";
import { corralService, dietaService } from "../services";
import {
  Corral,
  CreateCorralRequest,
  Dieta,
  PaginationParams,
  FilterParams,
} from "../types/caffitoAgro";
import CorralModal from "../components/agro/CorralModal";
import CorralTable from "../components/agro/CorralTable";
import { BiPlus, BiSearch, BiFilter } from "react-icons/bi";

const CorralsPage: React.FC = () => {
  const [corrals, setCorrals] = useState<Corral[]>([]);
  const [diets, setDiets] = useState<Dieta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCorral, setEditingCorral] = useState<Corral | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterParams>({});
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    limit: 10,
  });
  const [total, setTotal] = useState(0);

  const loadCorrals = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = { ...filters };
      if (searchTerm) {
        currentFilters.nombreCorral = searchTerm;
      }

      const response = await corralService.getCorrals(
        pagination,
        currentFilters
      );
      setCorrals(response.data);
      setTotal(response.total);
    } catch (err) {
      setError("Error al cargar los corrales");
      console.error("Error loading corrals:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadDiets = async () => {
    try {
      const response = await dietaService.getDietas({ page: 0, limit: 1000 });
      setDiets(response.data);
    } catch (err) {
      console.error("Error loading diets:", err);
    }
  };

  useEffect(() => {
    loadCorrals();
    loadDiets();
  }, [pagination, filters]);

  const handleCreateCorral = async (corralData: CreateCorralRequest) => {
    try {
      await corralService.createCorral(corralData);
      await loadCorrals();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error creating corral:", err);
      throw err;
    }
  };

  const handleUpdateCorral = async (
    id: number,
    corralData: Partial<CreateCorralRequest>
  ) => {
    try {
      await corralService.updateCorral(id, corralData);
      await loadCorrals();
      setIsModalOpen(false);
      setEditingCorral(null);
    } catch (err) {
      console.error("Error updating corral:", err);
      throw err;
    }
  };

  const handleDeleteCorral = async (id: number) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este corral?")) {
      try {
        await corralService.deleteCorral(id);
        await loadCorrals();
      } catch (err) {
        console.error("Error deleting corral:", err);
        setError("Error al eliminar el corral");
      }
    }
  };

  const handleEditCorral = (corral: Corral) => {
    setEditingCorral(corral);
    setIsModalOpen(true);
  };

  const handleNewCorral = () => {
    setEditingCorral(null);
    setIsModalOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadCorrals();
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
          <h1 className="text-3xl font-bold text-gray-900">Corrales</h1>
          <p className="text-gray-600 mt-1">
            Gestiona los corrales y su asignación de dietas
          </p>
        </div>
        <button
          onClick={handleNewCorral}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <BiPlus className="h-5 w-5" />
          Nuevo Corral
        </button>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <form onSubmit={handleSearch} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar por nombre
            </label>
            <div className="relative">
              <BiSearch className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ingresa el nombre del corral..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dieta asignada
            </label>
            <select
              value={filters.dietaId || ""}
              onChange={(e) =>
                handleFilterChange(
                  "dietaId",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Todas</option>
              {diets.map((diet) => (
                <option key={diet.id} value={diet.id}>
                  Dieta {diet.id} - {new Date(diet.fecha).toLocaleDateString()}
                </option>
              ))}
            </select>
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

      {/* Tabla de corrales */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <CorralTable
        corrals={corrals}
        loading={loading}
        onEdit={handleEditCorral}
        onDelete={handleDeleteCorral}
        pagination={pagination}
        total={total}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Modal */}
      <CorralModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCorral(null);
        }}
        onSubmit={
          editingCorral
            ? (data) => handleUpdateCorral(editingCorral.id, data)
            : handleCreateCorral
        }
        corral={editingCorral}
        diets={diets}
      />
    </div>
  );
};

export default CorralsPage;
