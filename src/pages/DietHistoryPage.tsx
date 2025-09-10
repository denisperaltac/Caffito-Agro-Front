import React, { useState, useEffect } from "react";
import {
  historialDietaService,
  corralService,
  dietaService,
} from "../services";
import {
  HistorialDieta,
  CreateHistorialDietaRequest,
  Corral,
  Dieta,
  PaginationParams,
  FilterParams,
} from "../types/caffitoAgro";
import { BiPlus, BiSearch, BiFilter } from "react-icons/bi";
import DietHistoryModal from "../components/agro/DietHistoryModal";
import DietHistoryTable from "../components/agro/DietHistoryTable";

const DietHistoryPage: React.FC = () => {
  const [dietHistory, setDietHistory] = useState<HistorialDieta[]>([]);
  const [corrals, setCorrals] = useState<Corral[]>([]);
  const [diets, setDiets] = useState<Dieta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<HistorialDieta | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterParams>({});
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    limit: 10,
  });
  const [total, setTotal] = useState(0);

  const loadDietHistory = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = { ...filters };
      if (searchTerm) {
        currentFilters.corralId = searchTerm;
      }

      const response = await historialDietaService.getHistorialDietas(
        pagination,
        currentFilters
      );
      setDietHistory(response.data);
      setTotal(response.total);
    } catch (err) {
      setError("Error al cargar el historial de dietas");
      console.error("Error loading diet history:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadCorrals = async () => {
    try {
      const response = await corralService.getCorrals({ page: 0, limit: 1000 });
      setCorrals(response.data);
    } catch (err) {
      console.error("Error loading corrals:", err);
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
    loadDietHistory();
    loadCorrals();
    loadDiets();
  }, [pagination, filters]);

  const handleCreateRecord = async (
    recordData: CreateHistorialDietaRequest
  ) => {
    try {
      await historialDietaService.createHistorialDieta(recordData);
      await loadDietHistory();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error creating diet history record:", err);
      throw err;
    }
  };

  const handleUpdateRecord = async (
    id: number,
    recordData: Partial<CreateHistorialDietaRequest>
  ) => {
    try {
      await historialDietaService.updateHistorialDieta(id, recordData);
      await loadDietHistory();
      setIsModalOpen(false);
      setEditingRecord(null);
    } catch (err) {
      console.error("Error updating diet history record:", err);
      throw err;
    }
  };

  const handleDeleteRecord = async (id: number) => {
    if (
      window.confirm(
        "¿Estás seguro de que quieres eliminar este registro del historial?"
      )
    ) {
      try {
        await historialDietaService.deleteHistorialDieta(id);
        await loadDietHistory();
      } catch (err) {
        console.error("Error deleting diet history record:", err);
        setError("Error al eliminar el registro del historial");
      }
    }
  };

  const handleEditRecord = (record: HistorialDieta) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleNewRecord = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadDietHistory();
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
          <h1 className="text-3xl font-bold text-gray-900">
            Historial de Dietas
          </h1>
          <p className="text-gray-600 mt-1">
            Gestiona el historial de dietas por corral
          </p>
        </div>
        <button
          onClick={handleNewRecord}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <BiPlus className="h-5 w-5" />
          Nuevo Registro
        </button>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <form onSubmit={handleSearch} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar por Corral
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
              Corral
            </label>
            <select
              value={filters.corralId || ""}
              onChange={(e) =>
                handleFilterChange(
                  "corralId",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Todos</option>
              {corrals.map((corral) => (
                <option key={corral.id} value={corral.id}>
                  {corral.nombreCorral}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dieta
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

      {/* Tabla de historial de dietas */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <DietHistoryTable
        dietHistory={dietHistory}
        loading={loading}
        onEdit={handleEditRecord}
        onDelete={handleDeleteRecord}
        pagination={pagination}
        total={total}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Modal */}
      <DietHistoryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingRecord(null);
        }}
        onSubmit={
          editingRecord
            ? (data) => handleUpdateRecord(editingRecord.id, data)
            : handleCreateRecord
        }
        dietHistoryRecord={editingRecord}
        corrals={corrals}
        diets={diets}
      />
    </div>
  );
};

export default DietHistoryPage;
