import React from "react";
import { Reproduccion, PaginationParams } from "../../types/caffitoAgro";
import { FaPencil } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";
import { Pagination } from "../common/Pagination";

interface ReproductionTableProps {
  reproductionRecords: Reproduccion[];
  loading: boolean;
  onEdit: (record: Reproduccion) => void;
  onDelete: (id: number) => void;
  pagination: PaginationParams;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (limit: number) => void;
}

const ReproductionTable: React.FC<ReproductionTableProps> = ({
  reproductionRecords,
  loading,
  onEdit,
  onDelete,
  pagination,
  total,
  onPageChange,
  onPageSizeChange,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES");
  };

  const getTypeBadge = (type: string) => {
    const typeClasses = {
      celo: "bg-pink-100 text-pink-800",
      inseminacion: "bg-blue-100 text-blue-800",
      nacimiento: "bg-green-100 text-green-800",
    };

    return (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${
          typeClasses[type as keyof typeof typeClasses] ||
          "bg-gray-100 text-gray-800"
        }`}
      >
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">
            Cargando registros de reproducción...
          </p>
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
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Animal (RP)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Detalles
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {reproductionRecords.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  No se encontraron registros de reproducción
                </td>
              </tr>
            ) : (
              reproductionRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      #{record.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatDate(record.fecha)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTypeBadge(record.tipo)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {record.animalId}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {record.tipo === "inseminacion" &&
                        record.tipoInseminacion && (
                          <div>Método: {record.tipoInseminacion}</div>
                        )}
                      {record.nombreInseminacion && (
                        <div>Nombre: {record.nombreInseminacion}</div>
                      )}
                      {record.fechaNacimiento && (
                        <div>
                          Nacimiento: {formatDate(record.fechaNacimiento)}
                        </div>
                      )}
                      {record.animalCriaId && (
                        <div>Cría: {record.animalCriaId}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => onEdit(record)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded-md hover:bg-blue-50"
                        title="Editar registro de reproducción"
                      >
                        <FaPencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(record.id)}
                        className="text-red-600 hover:text-red-900 p-1 rounded-md hover:bg-red-50"
                        title="Eliminar registro de reproducción"
                      >
                        <FaRegTrashAlt className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {reproductionRecords.length > 0 && (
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

export default ReproductionTable;
