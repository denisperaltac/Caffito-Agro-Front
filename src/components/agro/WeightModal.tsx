import React, { useState, useEffect } from "react";
import { Peso, CreatePesoRequest, Animal } from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";

interface WeightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePesoRequest) => Promise<void>;
  weight?: Peso | null;
  animals: Animal[];
}

const WeightModal: React.FC<WeightModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  weight,
  animals,
}) => {
  const [formData, setFormData] = useState<CreatePesoRequest>({
    fecha: "",
    kg: 0,
    ganancia: 0,
    animalId: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (weight) {
        setFormData({
          fecha: weight.fecha.split("T")[0], // Convert to YYYY-MM-DD format
          kg: weight.kg,
          ganancia: weight.ganancia,
          animalId: weight.animalId,
        });
      } else {
        setFormData({
          fecha: new Date().toISOString().split("T")[0], // Today's date
          kg: 0,
          ganancia: 0,
          animalId: "",
        });
      }
      setErrors({});
    }
  }, [isOpen, weight]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fecha) {
      newErrors.fecha = "La fecha es requerida";
    }

    if (!formData.animalId) {
      newErrors.animalId = "El animal es requerido";
    }

    if (formData.kg <= 0) {
      newErrors.kg = "El peso debe ser mayor a 0";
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

  const handleInputChange = (field: keyof CreatePesoRequest, value: any) => {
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

  const animalOptions = animals.map((animal) => ({
    value: animal.rp,
    label: `${animal.rp} - ${
      animal.madre ? `Madre: ${animal.madre}` : "Sin madre"
    }`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={weight ? "Editar Registro de Peso" : "Nuevo Registro de Peso"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <Input
            label="Fecha del Pesaje"
            type="date"
            value={formData.fecha}
            onChange={(e) => handleInputChange("fecha", e.target.value)}
            error={errors.fecha}
            required
          />

          <SelectInput
            label="Animal"
            value={formData.animalId}
            onChange={(value) => handleInputChange("animalId", value)}
            options={animalOptions}
            placeholder="Seleccionar animal"
            required
          />

          <Input
            label="Peso (kg)"
            type="number"
            step="0.1"
            min="0"
            value={formData.kg}
            onChange={(e) =>
              handleInputChange("kg", parseFloat(e.target.value) || 0)
            }
            error={errors.kg}
            required
          />

          <Input
            label="Ganancia (kg)"
            type="number"
            step="0.1"
            value={formData.ganancia}
            onChange={(e) =>
              handleInputChange("ganancia", parseFloat(e.target.value) || 0)
            }
            placeholder="Ganancia de peso desde el último registro"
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
            {loading ? "Guardando..." : weight ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default WeightModal;
