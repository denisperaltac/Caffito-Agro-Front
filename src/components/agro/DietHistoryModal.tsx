import React, { useState, useEffect } from "react";
import {
  HistorialDieta,
  CreateHistorialDietaRequest,
  Corral,
  Dieta,
} from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";

interface DietHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateHistorialDietaRequest) => Promise<void>;
  dietHistoryRecord?: HistorialDieta | null;
  corrals: Corral[];
  diets: Dieta[];
}

const DietHistoryModal: React.FC<DietHistoryModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  dietHistoryRecord,
  corrals,
  diets,
}) => {
  const [formData, setFormData] = useState<CreateHistorialDietaRequest>({
    corralId: 0,
    fecha: "",
    dietaId: 0,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (dietHistoryRecord) {
        setFormData({
          corralId: dietHistoryRecord.corralId,
          fecha: dietHistoryRecord.fecha.split("T")[0],
          dietaId: dietHistoryRecord.dietaId,
        });
      } else {
        setFormData({
          corralId: 0,
          fecha: new Date().toISOString().split("T")[0],
          dietaId: 0,
        });
      }
      setErrors({});
    }
  }, [isOpen, dietHistoryRecord]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.corralId || formData.corralId === 0) {
      newErrors.corralId = "El corral es requerido";
    }

    if (!formData.dietaId || formData.dietaId === 0) {
      newErrors.dietaId = "La dieta es requerida";
    }

    if (!formData.fecha) {
      newErrors.fecha = "La fecha es requerida";
    }

    if (formData.fecha && new Date(formData.fecha) > new Date()) {
      newErrors.fecha = "La fecha no puede ser futura";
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

  const handleInputChange = (
    field: keyof CreateHistorialDietaRequest,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        dietHistoryRecord
          ? "Editar Registro del Historial"
          : "Nuevo Registro del Historial"
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <SelectInput
            label="Corral"
            value={formData.corralId}
            onChange={(value) =>
              handleInputChange("corralId", value ? parseInt(value) : 0)
            }
            options={corralOptions}
            placeholder="Seleccionar corral"
            error={errors.corralId}
            required
          />

          <SelectInput
            label="Dieta"
            value={formData.dietaId}
            onChange={(value) =>
              handleInputChange("dietaId", value ? parseInt(value) : 0)
            }
            options={dietOptions}
            placeholder="Seleccionar dieta"
            error={errors.dietaId}
            required
          />

          <Input
            label="Fecha de Aplicación"
            type="date"
            value={formData.fecha}
            onChange={(e) => handleInputChange("fecha", e.target.value)}
            error={errors.fecha}
            required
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
            {loading
              ? "Guardando..."
              : dietHistoryRecord
              ? "Actualizar"
              : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default DietHistoryModal;
