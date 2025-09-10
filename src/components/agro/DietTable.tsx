import React, { useState } from "react";
import { Dieta, PaginationParams } from "../../types/caffitoAgro";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { FaEye } from "react-icons/fa6";
import { Pagination } from "../common/Pagination";

interface DietTableProps {
  diets: Dieta[];
  loading: boolean;
  onEdit: (diet: Dieta) => void;
  onDelete: (id: number) => void;
  pagination: PaginationParams;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (limit: number) => void;
}

const DietTable: React.FC<DietTableProps> = ({
  diets,
  loading,
  onEdit,
  onDelete,
  pagination,
  total,
  onPageChange,
  onPageSizeChange,
}) => {
  const [expandedDiet, setExpandedDiet] = useState<number | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES");
  };

  const getTotalProducts = (diet: Dieta) => {
    return diet.receta ? diet.receta.length : 0;
  };

  const toggleExpanded = (dietId: number) => {
    setExpandedDiet(expandedDiet === dietId ? null : dietId);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Cargando dietas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fecha
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Productos
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fecha de Creación
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {diets.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  No se encontraron dietas
                </td>
              </tr>
            ) : (
              diets.map((diet) => (
                <React.Fragment key={diet.id}>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        #{diet.id}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {formatDate(diet.fecha)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {getTotalProducts(diet)} productos
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {formatDate(diet.createdAt)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => toggleExpanded(diet.id)}
                          className="text-green-600 hover:text-green-900 p-1 rounded-md hover:bg-green-50"
                          title="Ver receta"
                        >
                          <FaEye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onEdit(diet)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded-md hover:bg-blue-50"
                          title="Editar dieta"
                        >
                          <FaPencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onDelete(diet.id)}
                          className="text-red-600 hover:text-red-900 p-1 rounded-md hover:bg-red-50"
                          title="Eliminar dieta"
                        >
                          <FaRegTrashAlt className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {expandedDiet === diet.id && diet.receta && (
                    <tr>
                      <td colSpan={5} className="px-6 py-4 bg-gray-50">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-gray-900">
                            Receta:
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                            {diet.receta.map((item, index) => (
                              <div
                                key={index}
                                className="bg-white p-3 rounded border text-xs"
                              >
                                <div className="font-medium">
                                  Producto ID: {item.productoId}
                                </div>
                                <div>Cantidad: {item.cantidad}</div>
                                <div>
                                  Valor Energético: {item.valorEnergetico}
                                </div>
                                <div>Materia Seca: {item.materiaSeca}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>

      {diets.length > 0 && (
        <div className="px-6 py-3 border-t border-gray-200">
          <Pagination
            currentPage={pagination.page || 0}
            totalItems={total}
            itemsPerPage={pagination.limit || 10}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        </div>
      )}
    </div>
  );
};

export default DietTable;
