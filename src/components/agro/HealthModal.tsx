import React, { useState, useEffect } from "react";
import { Sanidad, CreateSanidadRequest, Animal } from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";

interface HealthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateSanidadRequest) => Promise<void>;
  healthRecord?: Sanidad | null;
  animals: Animal[];
}

const HealthModal: React.FC<HealthModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  healthRecord,
  animals,
}) => {
  const [formData, setFormData] = useState<CreateSanidadRequest>({
    fecha: "",
    tipo: "aftosa",
    animalId: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (healthRecord) {
        setFormData({
          fecha: healthRecord.fecha.split("T")[0],
          tipo: healthRecord.tipo,
          animalId: healthRecord.animalId,
        });
      } else {
        setFormData({
          fecha: new Date().toISOString().split("T")[0],
          tipo: "aftosa",
          animalId: "",
        });
      }
      setErrors({});
    }
  }, [isOpen, healthRecord]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fecha) {
      newErrors.fecha = "La fecha es requerida";
    }

    if (!formData.animalId) {
      newErrors.animalId = "El animal es requerido";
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

  const handleInputChange = (field: keyof CreateSanidadRequest, value: any) => {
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

  const animalOptions = animals.map((animal) => ({
    value: animal.rp,
    label: `${animal.rp} - ${
      animal.madre ? `Madre: ${animal.madre}` : "Sin madre"
    }`,
  }));

  const typeOptions = [
    { value: "aftosa", label: "Aftosa" },
    { value: "tuberculina", label: "Tuberculina" },
    { value: "brucelosis", label: "Brucelosis" },
  ];

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={
        healthRecord
          ? "Editar Registro de Sanidad"
          : "Nuevo Registro de Sanidad"
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <Input
            label="Fecha del Control"
            type="date"
            value={formData.fecha}
            onChange={(e) => handleInputChange("fecha", e.target.value)}
            error={errors.fecha}
            required
          />

          <SelectInput
            label="Tipo de Control"
            value={formData.tipo}
            onChange={(value) => handleInputChange("tipo", value)}
            options={typeOptions}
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
            {loading ? "Guardando..." : healthRecord ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default HealthModal;
