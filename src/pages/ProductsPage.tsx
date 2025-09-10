import React, { useState, useEffect } from "react";
import { productoService } from "../services";
import {
  Producto,
  CreateProductoRequest,
  PaginationParams,
  FilterParams,
} from "../types/caffitoAgro";
import { BiPlus, BiSearch, BiFilter } from "react-icons/bi";
import ProductModal from "../components/agro/ProductModal";
import ProductTable from "../components/agro/ProductTable";

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Producto | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterParams>({});
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    limit: 10,
  });
  const [total, setTotal] = useState(0);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = { ...filters };
      if (searchTerm) {
        currentFilters.nombre = searchTerm;
      }

      const response = await productoService.getProductos(
        pagination,
        currentFilters
      );
      setProducts(response.data);
      setTotal(response.total);
    } catch (err) {
      setError("Error al cargar los productos");
      console.error("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [pagination, filters]);

  const handleCreateProduct = async (productData: CreateProductoRequest) => {
    try {
      await productoService.createProducto(productData);
      await loadProducts();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error creating product:", err);
      throw err;
    }
  };

  const handleUpdateProduct = async (
    id: number,
    productData: Partial<CreateProductoRequest>
  ) => {
    try {
      await productoService.updateProducto(id, productData);
      await loadProducts();
      setIsModalOpen(false);
      setEditingProduct(null);
    } catch (err) {
      console.error("Error updating product:", err);
      throw err;
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (
      window.confirm("¿Estás seguro de que quieres eliminar este producto?")
    ) {
      try {
        await productoService.deleteProducto(id);
        await loadProducts();
      } catch (err) {
        console.error("Error deleting product:", err);
        setError("Error al eliminar el producto");
      }
    }
  };

  const handleEditProduct = (product: Producto) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleNewProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadProducts();
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handlePageChange = (newPage: number) => {
    setPagination((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  const handlePageSizeChange = (newLimit: number) => {
    setPagination((prev) => ({
      ...prev,
      limit: newLimit,
      page: 0,
    }));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Productos</h1>
          <p className="text-gray-600 mt-1">
            Gestiona los productos para las dietas
          </p>
        </div>
        <button
          onClick={handleNewProduct}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <BiPlus className="h-5 w-5" />
          Nuevo Producto
        </button>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <form onSubmit={handleSearch} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar por nombre
            </label>
            <div className="relative">
              <BiSearch className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ingresa el nombre del producto..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Proveedor
            </label>
            <input
              type="text"
              value={filters.proveedor || ""}
              onChange={(e) =>
                handleFilterChange("proveedor", e.target.value || undefined)
              }
              placeholder="Filtrar por proveedor..."
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Precio mínimo
            </label>
            <input
              type="number"
              step="0.01"
              value={filters.precioMin || ""}
              onChange={(e) =>
                handleFilterChange(
                  "precioMin",
                  e.target.value ? parseFloat(e.target.value) : undefined
                )
              }
              placeholder="0.00"
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Precio máximo
            </label>
            <input
              type="number"
              step="0.01"
              value={filters.precioMax || ""}
              onChange={(e) =>
                handleFilterChange(
                  "precioMax",
                  e.target.value ? parseFloat(e.target.value) : undefined
                )
              }
              placeholder="999.99"
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <BiFilter className="h-5 w-5" />
            Filtrar
          </button>
        </form>
      </div>

      {/* Tabla de productos */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <ProductTable
        products={products}
        loading={loading}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
        pagination={pagination}
        total={total}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={
          editingProduct
            ? (data) => handleUpdateProduct(editingProduct.id, data)
            : handleCreateProduct
        }
        product={editingProduct}
      />
    </div>
  );
};

export default ProductsPage;
