import React, { useState, useEffect } from "react";
import {
  Reproduccion,
  CreateReproduccionRequest,
  Animal,
} from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";

interface ReproductionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateReproduccionRequest) => Promise<void>;
  reproductionRecord?: Reproduccion | null;
  animals: Animal[];
}

const ReproductionModal: React.FC<ReproductionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  reproductionRecord,
  animals,
}) => {
  const [formData, setFormData] = useState<CreateReproduccionRequest>({
    animalId: "",
    fecha: "",
    tipo: "celo",
    tipoInseminacion: undefined,
    nombreInseminacion: "",
    fechaNacimiento: undefined,
    animalCriaId: undefined,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (reproductionRecord) {
        setFormData({
          animalId: reproductionRecord.animalId,
          fecha: reproductionRecord.fecha.split("T")[0],
          tipo: reproductionRecord.tipo,
          tipoInseminacion: reproductionRecord.tipoInseminacion,
          nombreInseminacion: reproductionRecord.nombreInseminacion || "",
          fechaNacimiento: reproductionRecord.fechaNacimiento?.split("T")[0],
          animalCriaId: reproductionRecord.animalCriaId,
        });
      } else {
        setFormData({
          animalId: "",
          fecha: new Date().toISOString().split("T")[0],
          tipo: "celo",
          tipoInseminacion: undefined,
          nombreInseminacion: "",
          fechaNacimiento: undefined,
          animalCriaId: undefined,
        });
      }
      setErrors({});
    }
  }, [isOpen, reproductionRecord]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.animalId) {
      newErrors.animalId = "El animal es requerido";
    }

    if (!formData.fecha) {
      newErrors.fecha = "La fecha es requerida";
    }

    if (formData.tipo === "inseminacion" && !formData.tipoInseminacion) {
      newErrors.tipoInseminacion = "El tipo de inseminación es requerido";
    }

    if (formData.tipo === "nacimiento" && !formData.fechaNacimiento) {
      newErrors.fechaNacimiento = "La fecha de nacimiento es requerida";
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
    field: keyof CreateReproduccionRequest,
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

  const animalOptions = animals.map((animal) => ({
    value: animal.rp,
    label: `${animal.rp} - ${
      animal.madre ? `Madre: ${animal.madre}` : "Sin madre"
    }`,
  }));

  const typeOptions = [
    { value: "celo", label: "Celo" },
    { value: "inseminacion", label: "Inseminación" },
    { value: "nacimiento", label: "Nacimiento" },
  ];

  const inseminationTypeOptions = [
    { value: "toro", label: "Toro" },
    { value: "inseminacion_artificial", label: "Inseminación Artificial" },
  ];

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={
        reproductionRecord
          ? "Editar Registro de Reproducción"
          : "Nuevo Registro de Reproducción"
      }
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectInput
            label="Animal"
            value={formData.animalId}
            onChange={(value) => handleInputChange("animalId", value)}
            options={animalOptions}
            placeholder="Seleccionar animal"
            required
          />

          <Input
            label="Fecha"
            type="date"
            value={formData.fecha}
            onChange={(e) => handleInputChange("fecha", e.target.value)}
            error={errors.fecha}
            required
          />

          <SelectInput
            label="Tipo"
            value={formData.tipo}
            onChange={(value) => handleInputChange("tipo", value)}
            options={typeOptions}
            required
          />

          {formData.tipo === "inseminacion" && (
            <SelectInput
              label="Tipo de Inseminación"
              value={formData.tipoInseminacion}
              onChange={(value) => handleInputChange("tipoInseminacion", value)}
              options={inseminationTypeOptions}
              error={errors.tipoInseminacion}
            />
          )}

          {formData.tipo === "inseminacion" && (
            <Input
              label="Nombre de Inseminación"
              type="text"
              value={formData.nombreInseminacion}
              onChange={(e) =>
                handleInputChange("nombreInseminacion", e.target.value)
              }
              placeholder="Nombre del toro o método"
            />
          )}

          {formData.tipo === "nacimiento" && (
            <Input
              label="Fecha de Nacimiento"
              type="date"
              value={formData.fechaNacimiento}
              onChange={(e) =>
                handleInputChange("fechaNacimiento", e.target.value)
              }
              error={errors.fechaNacimiento}
            />
          )}

          {formData.tipo === "nacimiento" && (
            <Input
              label="RP de la Cría"
              type="text"
              value={formData.animalCriaId}
              onChange={(e) =>
                handleInputChange("animalCriaId", e.target.value)
              }
              placeholder="RP de la cría nacida"
            />
          )}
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
              : reproductionRecord
              ? "Actualizar"
              : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ReproductionModal;
