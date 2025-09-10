import React, { useState, useEffect } from "react";
import {
  Animal,
  CreateAnimalRequest,
  Corral,
  Dieta,
} from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";
import { corralService, dietaService } from "../../services";

interface AnimalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAnimalRequest) => Promise<void>;
  animal?: Animal | null;
}

const AnimalModal: React.FC<AnimalModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  animal,
}) => {
  const [formData, setFormData] = useState<CreateAnimalRequest>({
    rp: "",
    nacimiento: "",
    madre: "",
    padre: "",
    baja: "activo",
    corralId: undefined,
    dietaId: undefined,
  });
  const [corrals, setCorrals] = useState<Corral[]>([]);
  const [diets, setDiets] = useState<Dieta[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      loadCorrals();
      loadDiets();

      if (animal) {
        setFormData({
          rp: animal.rp,
          nacimiento: animal.nacimiento.split("T")[0], // Convert to YYYY-MM-DD format
          madre: animal.madre || "",
          padre: animal.padre || "",
          baja: animal.baja,
          corralId: animal.corralId || undefined,
          dietaId: animal.dietaId || undefined,
        });
      } else {
        setFormData({
          rp: "",
          nacimiento: "",
          madre: "",
          padre: "",
          baja: "activo",
          corralId: undefined,
          dietaId: undefined,
        });
      }
      setErrors({});
    }
  }, [isOpen, animal]);

  const loadCorrals = async () => {
    try {
      const response = await corralService.getCorrals({ page: 0, limit: 1000 });
      setCorrals(response.data);
    } catch (error) {
      console.error("Error loading corrals:", error);
    }
  };

  const loadDiets = async () => {
    try {
      const response = await dietaService.getDietas({ page: 0, limit: 1000 });
      setDiets(response.data);
    } catch (error) {
      console.error("Error loading diets:", error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.rp.trim()) {
      newErrors.rp = "El RP es requerido";
    }

    if (!formData.nacimiento) {
      newErrors.nacimiento = "La fecha de nacimiento es requerida";
    }

    if (formData.nacimiento && new Date(formData.nacimiento) > new Date()) {
      newErrors.nacimiento = "La fecha de nacimiento no puede ser futura";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof CreateAnimalRequest, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const corralOptions = corrals.map((corral) => ({
    value: corral.id,
    label: corral.nombreCorral,
  }));

  const dietOptions = diets.map((diet) => ({
    value: diet.id,
    label: `Dieta ${diet.id} - ${new Date(diet.fecha).toLocaleDateString()}`,
  }));

  const statusOptions = [
    { value: "activo", label: "Activo" },
    { value: "venta", label: "Venta" },
    { value: "muerto", label: "Muerto" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={animal ? "Editar Animal" : "Nuevo Animal"}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="RP (Identificador único)"
            type="text"
            value={formData.rp}
            onChange={(e) => handleInputChange("rp", e.target.value)}
            error={errors.rp}
            required
            disabled={!!animal} // RP cannot be changed when editing
          />

          <Input
            label="Fecha de Nacimiento"
            type="date"
            value={formData.nacimiento}
            onChange={(e) => handleInputChange("nacimiento", e.target.value)}
            error={errors.nacimiento}
            required
          />

          <Input
            label="Madre"
            type="text"
            value={formData.madre}
            onChange={(e) => handleInputChange("madre", e.target.value)}
            placeholder="RP de la madre (opcional)"
          />

          <Input
            label="Padre"
            type="text"
            value={formData.padre}
            onChange={(e) => handleInputChange("padre", e.target.value)}
            placeholder="RP del padre (opcional)"
          />

          <SelectInput
            label="Estado"
            value={formData.baja}
            onChange={(value) => handleInputChange("baja", value)}
            options={statusOptions}
            required
          />

          <SelectInput
            label="Corral"
            value={formData.corralId}
            onChange={(value) =>
              handleInputChange("corralId", value ? parseInt(value) : undefined)
            }
            options={corralOptions}
            placeholder="Seleccionar corral (opcional)"
          />

          <SelectInput
            label="Dieta"
            value={formData.dietaId}
            onChange={(value) =>
              handleInputChange("dietaId", value ? parseInt(value) : undefined)
            }
            options={dietOptions}
            placeholder="Seleccionar dieta (opcional)"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Guardando..." : animal ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AnimalModal;
