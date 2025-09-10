import React, { useState, useEffect } from "react";
import { sanidadService, animalService } from "../services";
import {
  Sanidad,
  CreateSanidadRequest,
  Animal,
  PaginationParams,
  FilterParams,
} from "../types/caffitoAgro";
import { BiPlus, BiSearch, BiFilter } from "react-icons/bi";
import HealthModal from "../components/agro/HealthModal";
import HealthTable from "../components/agro/HealthTable";

const HealthPage: React.FC = () => {
  const [healthRecords, setHealthRecords] = useState<Sanidad[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<Sanidad | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterParams>({});
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    limit: 10,
  });
  const [total, setTotal] = useState(0);

  const loadHealthRecords = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = { ...filters };
      if (searchTerm) {
        currentFilters.animalId = searchTerm;
      }

      const response = await sanidadService.getSanidads(
        pagination,
        currentFilters
      );
      setHealthRecords(response.data);
      setTotal(response.total);
    } catch (err) {
      setError("Error al cargar los registros de sanidad");
      console.error("Error loading health records:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadAnimals = async () => {
    try {
      const response = await animalService.getAnimals({ page: 0, limit: 1000 });
      setAnimals(response.data);
    } catch (err) {
      console.error("Error loading animals:", err);
    }
  };

  useEffect(() => {
    loadHealthRecords();
    loadAnimals();
  }, [pagination, filters]);

  const handleCreateRecord = async (recordData: CreateSanidadRequest) => {
    try {
      await sanidadService.createSanidad(recordData);
      await loadHealthRecords();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error creating health record:", err);
      throw err;
    }
  };

  const handleUpdateRecord = async (
    id: number,
    recordData: Partial<CreateSanidadRequest>
  ) => {
    try {
      await sanidadService.updateSanidad(id, recordData);
      await loadHealthRecords();
      setIsModalOpen(false);
      setEditingRecord(null);
    } catch (err) {
      console.error("Error updating health record:", err);
      throw err;
    }
  };

  const handleDeleteRecord = async (id: number) => {
    if (
      window.confirm(
        "¿Estás seguro de que quieres eliminar este registro de sanidad?"
      )
    ) {
      try {
        await sanidadService.deleteSanidad(id);
        await loadHealthRecords();
      } catch (err) {
        console.error("Error deleting health record:", err);
        setError("Error al eliminar el registro de sanidad");
      }
    }
  };

  const handleEditRecord = (record: Sanidad) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleNewRecord = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadHealthRecords();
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
            Registros de Sanidad
          </h1>
          <p className="text-gray-600 mt-1">
            Gestiona los controles sanitarios de los animales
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
              Buscar por Animal (RP)
            </label>
            <div className="relative">
              <BiSearch className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ingresa el RP del animal..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo
            </label>
            <select
              value={filters.tipo || ""}
              onChange={(e) =>
                handleFilterChange("tipo", e.target.value || undefined)
              }
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Todos</option>
              <option value="aftosa">Aftosa</option>
              <option value="tuberculina">Tuberculina</option>
              <option value="brucelosis">Brucelosis</option>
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

      {/* Tabla de registros de sanidad */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <HealthTable
        healthRecords={healthRecords}
        loading={loading}
        onEdit={handleEditRecord}
        onDelete={handleDeleteRecord}
        pagination={pagination}
        total={total}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Modal */}
      <HealthModal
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
        healthRecord={editingRecord}
        animals={animals}
      />
    </div>
  );
};

export default HealthPage;
