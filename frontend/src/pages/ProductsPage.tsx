/**
 * ProductsPage.tsx
 *
 * Página de gestión de productos
 * Aquí se muestran, crean, editan y eliminan productos
 *
 * Características:
 * - Listado de productos en tabla
 * - Formulario para crear/editar
 * - Botones de acción (editar, eliminar)
 * - Modal para crear/editar producto
 */

import { useState, useEffect } from "react";
import type { Producto } from "../services/productsService";
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
} from "../services/productsService";

export default function ProductsPage() {
  // Estados para la lista de productos
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Estados para el formulario
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: "",
    precio: 0,
    stock: 0,
    categoria: "",
  });

  /**
   * Cargar productos al montar el componente
   * useEffect se ejecuta solo una vez (array vacío)
   */
  useEffect(() => {
    cargarProductos();
  }, []);

  /**
   * Cargar todos los productos del API
   */
  const cargarProductos = async () => {
    try {
      setLoading(true);
      setError("");
      const datos = await getProductos();
      setProductos(datos);
    } catch (err: any) {
      setError("Error al cargar productos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Abrir modal para crear nuevo producto
   */
  const abrirCrear = () => {
    setEditingId(null);
    setFormData({
      nombre: "",
      precio: 0,
      stock: 0,
      categoria: "",
    });
    setShowModal(true);
  };

  /**
   * Abrir modal para editar un producto
   *
   * @param producto - Producto a editar
   */
  const abrirEditar = (producto: Producto) => {
    setEditingId(producto.id);
    setFormData({
      nombre: producto.nombre,
      precio: producto.precio,
      stock: producto.stock,
      categoria: producto.categoria,
    });
    setShowModal(true);
  };

  /**
   * Cerrar modal
   */
  const cerrarModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  /**
   * Manejar cambios en el formulario
   *
   * @param e - Evento del input
   */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "precio" || name === "stock" ? parseFloat(value) : value,
    });
  };

  /**
   * Guardar producto (crear o editar)
   */
  const guardarProducto = async () => {
    try {
      setError("");

      // Validar datos
      if (
        !formData.nombre ||
        formData.precio <= 0 ||
        formData.stock < 0 ||
        !formData.categoria
      ) {
        setError("Completa todos los campos correctamente");
        return;
      }

      if (editingId) {
        // Editar producto existente
        await updateProducto(editingId, formData);
      } else {
        // Crear nuevo producto
        await createProducto(formData);
      }

      // Recargar productos y cerrar modal
      await cargarProductos();
      cerrarModal();
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al guardar producto");
    }
  };

  /**
   * Eliminar un producto
   *
   * @param id - ID del producto a eliminar
   */
  const eliminarProducto = async (id: string) => {
    if (
      !window.confirm("¿Estás seguro de que deseas eliminar este producto?")
    ) {
      return;
    }

    try {
      setError("");
      await deleteProducto(id);
      await cargarProductos();
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al eliminar producto");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Gestión de Productos</h1>
          <button
            onClick={abrirCrear}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            + Nuevo Producto
          </button>
        </div>

        {/* Mostrar errores */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Tabla de productos */}
        {loading ? (
          <p className="text-center">Cargando...</p>
        ) : productos.length === 0 ? (
          <p className="text-center text-gray-500">
            No hay productos registrados
          </p>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">Nombre</th>
                  <th className="px-6 py-3 text-left">Categoría</th>
                  <th className="px-6 py-3 text-left">Precio</th>
                  <th className="px-6 py-3 text-left">Stock</th>
                  <th className="px-6 py-3 text-left">Estado</th>
                  <th className="px-6 py-3 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((producto) => (
                  <tr key={producto.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{producto.nombre}</td>
                    <td className="px-6 py-4">{producto.categoria}</td>
                    <td className="px-6 py-4">${producto.precio.toFixed(2)}</td>
                    <td className="px-6 py-4">{producto.stock}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          producto.activo
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {producto.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => abrirEditar(producto)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => eliminarProducto(producto.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal para crear/editar */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingId ? "Editar Producto" : "Nuevo Producto"}
            </h2>

            {/* Formulario */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                guardarProducto();
              }}
            >
              {/* Campo Nombre */}
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Café Americano"
                />
              </div>

              {/* Campo Categoría */}
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">
                  Categoría
                </label>
                <select
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecciona una categoría</option>
                  <option value="Bebidas">Bebidas</option>
                  <option value="Postres">Postres</option>
                  <option value="Comidas">Comidas</option>
                  <option value="Snacks">Snacks</option>
                </select>
              </div>

              {/* Campo Precio */}
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">
                  Precio
                </label>
                <input
                  type="number"
                  name="precio"
                  value={formData.precio}
                  onChange={handleInputChange}
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
              </div>

              {/* Campo Stock */}
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
              </div>

              {/* Botones */}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
