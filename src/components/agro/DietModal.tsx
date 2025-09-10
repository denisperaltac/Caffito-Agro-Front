import React, { useState, useEffect } from "react";
import {
  Dieta,
  CreateDietaRequest,
  Producto,
  RecetaItem,
} from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";
import SelectInput from "../common/SelectInput";
import { FaPlus } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa";

interface DietModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateDietaRequest) => Promise<void>;
  diet?: Dieta | null;
  products: Producto[];
}

const DietModal: React.FC<DietModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  diet,
  products,
}) => {
  const [formData, setFormData] = useState<CreateDietaRequest>({
    fecha: "",
    receta: [],
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (diet) {
        setFormData({
          fecha: diet.fecha.split("T")[0], // Convert to YYYY-MM-DD format
          receta: diet.receta || [],
        });
      } else {
        setFormData({
          fecha: new Date().toISOString().split("T")[0], // Today's date
          receta: [],
        });
      }
      setErrors({});
    }
  }, [isOpen, diet]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fecha) {
      newErrors.fecha = "La fecha es requerida";
    }

    if (formData.receta.length === 0) {
      newErrors.receta = "Debe agregar al menos un producto a la receta";
    }

    // Validate each recipe item
    formData.receta.forEach((item, index) => {
      if (!item.productoId) {
        newErrors[`receta_${index}_producto`] = "Debe seleccionar un producto";
      }
      if (!item.cantidad.trim()) {
        newErrors[`receta_${index}_cantidad`] = "La cantidad es requerida";
      }
      if (!item.valorEnergetico.trim()) {
        newErrors[`receta_${index}_valorEnergetico`] =
          "El valor energético es requerido";
      }
      if (!item.materiaSeca.trim()) {
        newErrors[`receta_${index}_materiaSeca`] =
          "La materia seca es requerida";
      }
    });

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

  const handleInputChange = (field: keyof CreateDietaRequest, value: any) => {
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

  const addRecipeItem = () => {
    const newItem: RecetaItem = {
      productoId: 0,
      cantidad: "",
      valorEnergetico: "",
      materiaSeca: "",
    };

    setFormData((prev) => ({
      ...prev,
      receta: [...prev.receta, newItem],
    }));
  };

  const removeRecipeItem = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      receta: prev.receta.filter((_, i) => i !== index),
    }));
  };

  const updateRecipeItem = (
    index: number,
    field: keyof RecetaItem,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      receta: prev.receta.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const productOptions = products.map((product) => ({
    value: product.id,
    label: `${product.nombre} - ${product.proveedor}`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={diet ? "Editar Dieta" : "Nueva Dieta"}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <Input
            label="Fecha de la Dieta"
            type="date"
            value={formData.fecha}
            onChange={(e) => handleInputChange("fecha", e.target.value)}
            error={errors.fecha}
            required
          />

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Receta
              </label>
              <button
                type="button"
                onClick={addRecipeItem}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <FaPlus className="h-4 w-4 mr-1" />
                Agregar Producto
              </button>
            </div>

            {errors.receta && (
              <p className="text-red-600 text-sm mt-1">{errors.receta}</p>
            )}

            <div className="space-y-3">
              {formData.receta.map((item, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-sm font-medium text-gray-900">
                      Producto {index + 1}
                    </h4>
                    <button
                      type="button"
                      onClick={() => removeRecipeItem(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaRegTrashAlt className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <SelectInput
                      label="Producto"
                      value={item.productoId}
                      onChange={(value) =>
                        updateRecipeItem(
                          index,
                          "productoId",
                          value ? parseInt(value) : 0
                        )
                      }
                      options={productOptions}
                      placeholder="Seleccionar producto"
                      error={errors[`receta_${index}_producto`]}
                    />

                    <Input
                      label="Cantidad"
                      type="text"
                      value={item.cantidad}
                      onChange={(e) =>
                        updateRecipeItem(index, "cantidad", e.target.value)
                      }
                      placeholder="Ej: 20kg, 5 litros"
                      error={errors[`receta_${index}_cantidad`]}
                    />

                    <Input
                      label="Valor Energético"
                      type="text"
                      value={item.valorEnergetico}
                      onChange={(e) =>
                        updateRecipeItem(
                          index,
                          "valorEnergetico",
                          e.target.value
                        )
                      }
                      placeholder="Ej: 20k, 15 MJ/kg"
                      error={errors[`receta_${index}_valorEnergetico`]}
                    />

                    <Input
                      label="Materia Seca"
                      type="text"
                      value={item.materiaSeca}
                      onChange={(e) =>
                        updateRecipeItem(index, "materiaSeca", e.target.value)
                      }
                      placeholder="Ej: 5%, 12%"
                      error={errors[`receta_${index}_materiaSeca`]}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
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
            {loading ? "Guardando..." : diet ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default DietModal;
