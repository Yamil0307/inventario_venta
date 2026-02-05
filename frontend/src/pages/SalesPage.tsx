/**
 * SalesPage.tsx
 *
 * Página de Ventas
 * Formulario completo para registrar ventas:
 * - Seleccionar productos del inventario
 * - Especificar cantidad
 * - Ver carrito con cálculo automático de total
 * - Confirmar y registrar venta
 *
 * Características:
 * - Validación de stock disponible
 * - Cálculo automático de subtotales
 * - Edición de cantidades en carrito
 * - Resumen de venta antes de confirmar
 */

import { useState, useEffect } from "react";
import { createVenta, getTotalVentasHoy } from "../services/salesService";
import { getProductos } from "../services/productsService";
import { getUser } from "../services/authService";
import type { Producto } from "../services/productsService";

interface ProductoEnCarrito extends Producto {
  cantidadVenta: number;
  subtotal: number;
}

export default function SalesPage() {
  // Estados para productos disponibles
  const [productosDisponibles, setProductosDisponibles] = useState<Producto[]>(
    [],
  );

  // Estados para el carrito
  const [carrito, setCarrito] = useState<ProductoEnCarrito[]>([]);
  const [selectedProductoId, setSelectedProductoId] = useState("");
  const [cantidad, setCantidad] = useState(1);

  // Estados para la interfaz
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [totalHoy, setTotalHoy] = useState(0);

  const user = getUser();

  /**
   * Cargar productos disponibles al montar el componente
   */
  useEffect(() => {
    cargarProductos();
    cargarTotalVentas();
  }, []);

  const cargarProductos = async () => {
    try {
      const datos = await getProductos();
      // Filtrar solo productos activos con stock
      setProductosDisponibles(datos.filter((p) => p.activo && p.stock > 0));
    } catch (err) {
      setError("Error al cargar productos");
      console.error(err);
    }
  };

  const cargarTotalVentas = async () => {
    try {
      const total = await getTotalVentasHoy();
      setTotalHoy(total);
    } catch (err) {
      console.error(err);
    }
  };

  /**
   * Agregar producto al carrito
   * Valida:
   * - Que exista el producto seleccionado
   * - Que la cantidad sea válida
   * - Que haya stock suficiente
   * Si el producto ya está en el carrito, suma la cantidad
   */
  const agregarAlCarrito = () => {
    if (!selectedProductoId) {
      setError("Selecciona un producto");
      return;
    }

    if (cantidad <= 0) {
      setError("La cantidad debe ser mayor a 0");
      return;
    }

    const producto = productosDisponibles.find(
      (p) => p.id === selectedProductoId,
    );
    if (!producto) {
      setError("Producto no encontrado");
      return;
    }

    if (cantidad > producto.stock) {
      setError(`Stock insuficiente. Disponible: ${producto.stock}`);
      return;
    }

    setError("");

    // Verificar si el producto ya está en el carrito
    const productoEnCarrito = carrito.find((p) => p.id === selectedProductoId);

    if (productoEnCarrito) {
      // Si ya está, aumentar la cantidad
      const nuevaCantidad = productoEnCarrito.cantidadVenta + cantidad;
      if (nuevaCantidad > producto.stock) {
        setError(`Stock insuficiente. Máximo: ${producto.stock}`);
        return;
      }

      setCarrito(
        carrito.map((p) =>
          p.id === selectedProductoId
            ? {
                ...p,
                cantidadVenta: nuevaCantidad,
                subtotal: nuevaCantidad * p.precio,
              }
            : p,
        ),
      );
    } else {
      // Si no está, agregarlo
      setCarrito([
        ...carrito,
        {
          ...producto,
          cantidadVenta: cantidad,
          subtotal: cantidad * producto.precio,
        },
      ]);
    }

    // Limpiar campos
    setSelectedProductoId("");
    setCantidad(1);
  };

  /**
   * Eliminar producto del carrito
   */
  const eliminarDelCarrito = (productoId: string) => {
    setCarrito(carrito.filter((p) => p.id !== productoId));
  };

  /**
   * Actualizar cantidad de un producto en el carrito
   * Si la cantidad es 0 o menor, elimina el producto
   */
  const actualizarCantidad = (productoId: string, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(productoId);
      return;
    }

    const producto = productosDisponibles.find((p) => p.id === productoId);
    if (producto && nuevaCantidad > producto.stock) {
      setError(`Stock insuficiente. Máximo: ${producto.stock}`);
      return;
    }

    setCarrito(
      carrito.map((p) =>
        p.id === productoId
          ? {
              ...p,
              cantidadVenta: nuevaCantidad,
              subtotal: nuevaCantidad * p.precio,
            }
          : p,
      ),
    );
    setError("");
  };

  /**
   * Calcular total del carrito
   * Suma todos los subtotales de los productos
   */
  const totalCarrito = carrito.reduce((sum, p) => sum + p.subtotal, 0);

  /**
   * Confirmar y registrar la venta
   * Envía al backend:
   * - ID del usuario
   * - Array de productos con ID y cantidad
   *
   * El backend se encarga de:
   * - Validar stock
   * - Deducir stock
   * - Crear registro de venta
   * - Calcular total
   */
  const confirmarVenta = async () => {
    if (carrito.length === 0) {
      setError("El carrito está vacío");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      // Preparar datos para enviar
      const ventaData = {
        usuarioId: user?.id || "1",
        productos: carrito.map((p) => ({
          productoId: p.id,
          cantidad: p.cantidadVenta,
        })),
      };

      // Registrar venta
      await createVenta(ventaData.usuarioId, ventaData.productos);

      setSuccess("Venta registrada exitosamente");
      setCarrito([]);

      // Recargar productos y total
      await cargarProductos();
      await cargarTotalVentas();

      // Limpiar mensajes después de 3 segundos
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Error al registrar venta",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Registrar Venta</h1>
          <p className="text-gray-600">
            Total ventas del día: ${totalHoy.toFixed(2)}
          </p>
        </div>

        {/* Mensajes de error y éxito */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          {/* Panel izquierdo: Seleccionar productos */}
          <div className="col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Seleccionar Productos</h2>

            {/* Selector de producto */}
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Producto
              </label>
              <select
                value={selectedProductoId}
                onChange={(e) => setSelectedProductoId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecciona un producto</option>
                {productosDisponibles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre} - ${p.precio.toFixed(2)} (Stock: {p.stock})
                  </option>
                ))}
              </select>
            </div>

            {/* Input de cantidad y botón agregar */}
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Cantidad
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(parseInt(e.target.value) || 1)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={agregarAlCarrito}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
                >
                  Agregar
                </button>
              </div>
            </div>

            {/* Tabla del carrito */}
            {carrito.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xl font-bold mb-4">Carrito de Compras</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="px-4 py-2 text-left">Producto</th>
                        <th className="px-4 py-2 text-left">Precio</th>
                        <th className="px-4 py-2 text-left">Cantidad</th>
                        <th className="px-4 py-2 text-left">Subtotal</th>
                        <th className="px-4 py-2 text-left">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {carrito.map((producto) => (
                        <tr
                          key={producto.id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="px-4 py-2">{producto.nombre}</td>
                          <td className="px-4 py-2">
                            ${producto.precio.toFixed(2)}
                          </td>
                          <td className="px-4 py-2">
                            <input
                              type="number"
                              min="1"
                              value={producto.cantidadVenta}
                              onChange={(e) =>
                                actualizarCantidad(
                                  producto.id,
                                  parseInt(e.target.value) || 1,
                                )
                              }
                              className="w-16 px-2 py-1 border border-gray-300 rounded"
                            />
                          </td>
                          <td className="px-4 py-2">
                            ${producto.subtotal.toFixed(2)}
                          </td>
                          <td className="px-4 py-2">
                            <button
                              onClick={() => eliminarDelCarrito(producto.id)}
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
              </div>
            )}
          </div>

          {/* Panel derecho: Resumen y confirmar */}
          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h2 className="text-2xl font-bold mb-4">Resumen</h2>

            {carrito.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Carrito vacío</p>
            ) : (
              <>
                <div className="mb-6 space-y-2">
                  <p className="text-gray-600">
                    Productos:{" "}
                    <span className="font-bold">{carrito.length}</span>
                  </p>
                  <p className="text-gray-600">
                    Cantidad total:{" "}
                    <span className="font-bold">
                      {carrito.reduce((sum, p) => sum + p.cantidadVenta, 0)}
                    </span>
                  </p>
                  <div className="border-t pt-2 mt-2">
                    <p className="text-xl font-bold">
                      Total:{" "}
                      <span className="text-blue-600">
                        ${totalCarrito.toFixed(2)}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={confirmarVenta}
                  disabled={loading || carrito.length === 0}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded"
                >
                  {loading ? "Registrando..." : "Confirmar Venta"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
