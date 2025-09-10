import React, { useState, useEffect } from "react";
import { animalService } from "../services";
import {
  Animal,
  CreateAnimalRequest,
  PaginationParams,
  FilterParams,
} from "../types/caffitoAgro";
import { BiPlus, BiSearch, BiFilter } from "react-icons/bi";
import AnimalModal from "../components/agro/AnimalModal";
import AnimalTable from "../components/agro/AnimalTable";

const AnimalsPage: React.FC = () => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterParams>({});
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    limit: 10,
  });
  const [total, setTotal] = useState(0);

  const loadAnimals = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = { ...filters };
      if (searchTerm) {
        currentFilters.rp = searchTerm;
      }

      const response = await animalService.getAnimals(
        pagination,
        currentFilters
      );
      setAnimals(response.data);
      setTotal(response.total);
    } catch (err) {
      setError("Error al cargar los animales");
      console.error("Error loading animals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnimals();
  }, [pagination, filters]);

  const handleCreateAnimal = async (animalData: CreateAnimalRequest) => {
    try {
      await animalService.createAnimal(animalData);
      await loadAnimals();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error creating animal:", err);
      throw err;
    }
  };

  const handleUpdateAnimal = async (
    rp: string,
    animalData: Partial<CreateAnimalRequest>
  ) => {
    try {
      await animalService.updateAnimal(rp, animalData);
      await loadAnimals();
      setIsModalOpen(false);
      setEditingAnimal(null);
    } catch (err) {
      console.error("Error updating animal:", err);
      throw err;
    }
  };

  const handleDeleteAnimal = async (rp: string) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este animal?")) {
      try {
        await animalService.deleteAnimal(rp);
        await loadAnimals();
      } catch (err) {
        console.error("Error deleting animal:", err);
        setError("Error al eliminar el animal");
      }
    }
  };

  const handleEditAnimal = (animal: Animal) => {
    setEditingAnimal(animal);
    setIsModalOpen(true);
  };

  const handleNewAnimal = () => {
    setEditingAnimal(null);
    setIsModalOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadAnimals();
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
          <h1 className="text-3xl font-bold text-gray-900">Animales</h1>
          <p className="text-gray-600 mt-1">
            Gestiona el inventario de animales
          </p>
        </div>
        <button
          onClick={handleNewAnimal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <BiPlus className="h-5 w-5" />
          Nuevo Animal
        </button>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <form onSubmit={handleSearch} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar por RP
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
              Estado
            </label>
            <select
              value={filters.baja || ""}
              onChange={(e) =>
                handleFilterChange("baja", e.target.value || undefined)
              }
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Todos</option>
              <option value="activo">Activo</option>
              <option value="venta">Venta</option>
              <option value="muerto">Muerto</option>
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

      {/* Tabla de animales */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <AnimalTable
        animals={animals}
        loading={loading}
        onEdit={handleEditAnimal}
        onDelete={handleDeleteAnimal}
        pagination={pagination}
        total={total}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Modal */}
      <AnimalModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAnimal(null);
        }}
        onSubmit={
          editingAnimal
            ? (data) => handleUpdateAnimal(editingAnimal.rp, data)
            : handleCreateAnimal
        }
        animal={editingAnimal}
      />
    </div>
  );
};

export default AnimalsPage;
