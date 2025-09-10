import React, { useState, useEffect } from "react";
import { Corral, CreateCorralRequest, Dieta } from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";

interface CorralModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateCorralRequest) => Promise<void>;
  corral?: Corral | null;
  diets: Dieta[];
}

const CorralModal: React.FC<CorralModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  corral,
  diets,
}) => {
  const [formData, setFormData] = useState<CreateCorralRequest>({
    nombreCorral: "",
    dietaId: undefined,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (corral) {
        setFormData({
          nombreCorral: corral.nombreCorral,
          dietaId: corral.dietaId || undefined,
        });
      } else {
        setFormData({
          nombreCorral: "",
          dietaId: undefined,
        });
      }
      setErrors({});
    }
  }, [isOpen, corral]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombreCorral.trim()) {
      newErrors.nombreCorral = "El nombre del corral es requerido";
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

  const handleInputChange = (field: keyof CreateCorralRequest, value: any) => {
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

  const dietOptions = diets.map((diet) => ({
    value: diet.id,
    label: `Dieta ${diet.id} - ${new Date(diet.fecha).toLocaleDateString()}`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={corral ? "Editar Corral" : "Nuevo Corral"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <Input
            label="Nombre del Corral"
            type="text"
            value={formData.nombreCorral}
            onChange={(e) => handleInputChange("nombreCorral", e.target.value)}
            error={errors.nombreCorral}
            placeholder="Ej: Corral A, Corral de Engorde..."
            required
          />

          <SelectInput
            label="Dieta Asignada"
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
            {loading ? "Guardando..." : corral ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CorralModal;
