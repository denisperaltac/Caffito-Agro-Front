import React, { useState, useEffect } from "react";
import { Producto, CreateProductoRequest } from "../../types/caffitoAgro";
import { Modal } from "../common/Modal";
import { Input } from "../common/Input";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateProductoRequest) => Promise<void>;
  product?: Producto | null;
}

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  product,
}) => {
  const [formData, setFormData] = useState<CreateProductoRequest>({
    nombre: "",
    proveedor: "",
    precio: 0,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (product) {
        setFormData({
          nombre: product.nombre,
          proveedor: product.proveedor,
          precio: product.precio,
        });
      } else {
        setFormData({
          nombre: "",
          proveedor: "",
          precio: 0,
        });
      }
      setErrors({});
    }
  }, [isOpen, product]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
    }

    if (!formData.proveedor.trim()) {
      newErrors.proveedor = "El proveedor es requerido";
    }

    if (formData.precio <= 0) {
      newErrors.precio = "El precio debe ser mayor a 0";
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
    field: keyof CreateProductoRequest,
    value: any
  ) => {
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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? "Editar Producto" : "Nuevo Producto"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <Input
            label="Nombre del Producto"
            type="text"
            value={formData.nombre}
            onChange={(e) => handleInputChange("nombre", e.target.value)}
            error={errors.nombre}
            placeholder="Ej: Maíz, Soja, Alfalfa..."
            required
          />

          <Input
            label="Proveedor"
            type="text"
            value={formData.proveedor}
            onChange={(e) => handleInputChange("proveedor", e.target.value)}
            error={errors.proveedor}
            placeholder="Nombre del proveedor"
            required
          />

          <Input
            label="Precio (€)"
            type="number"
            step="0.01"
            min="0"
            value={formData.precio}
            onChange={(e) =>
              handleInputChange("precio", parseFloat(e.target.value) || 0)
            }
            error={errors.precio}
            placeholder="0.00"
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
            {loading ? "Guardando..." : product ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProductModal;
