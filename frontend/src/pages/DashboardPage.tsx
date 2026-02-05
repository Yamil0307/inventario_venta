/**
 * DashboardPage.tsx
 *
 * Dashboard principal con estadísticas en tiempo real
 * Muestra:
 * - Total vendido hoy (suma de todas las ventas del día)
 * - Cantidad de ventas realizadas hoy
 * - Productos con stock bajo (< 10 unidades)
 *
 * Características:
 * - Se actualizan al cargar la página
 * - Manejo de errores para llamadas a API
 * - Estados de carga mientras se obtienen datos
 */

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { logout, getUser } from "../services/authService";
import { getTotalVentasHoy, getVentasHoy } from "../services/salesService";
import { getProductos } from "../services/productsService";
import type { Producto } from "../services/productsService";

interface EstadisticasVentas {
  totalVentas: number;
  cantidadVentas: number;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = getUser();

  // Estados para estadísticas
  const [estadisticas, setEstadisticas] = useState<EstadisticasVentas>({
    totalVentas: 0,
    cantidadVentas: 0,
  });

  // Estados para productos con stock bajo
  const [productosStockBajo, setProductosStockBajo] = useState<Producto[]>([]);

  // Estados para la interfaz
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /**
   * Cargar todas las estadísticas al montar el componente
   */
  useEffect(() => {
    cargarEstadisticas();
  }, []);

  /**
   * Función auxiliar para cargar todas las estadísticas
   */
  const cargarEstadisticas = async () => {
    try {
      setLoading(true);
      setError("");

      // Obtener total vendido hoy y cantidad de ventas
      const totalHoy = await getTotalVentasHoy();
      const ventasHoy = await getVentasHoy();

      setEstadisticas({
        totalVentas: totalHoy,
        cantidadVentas: ventasHoy.length,
      });

      // Obtener productos y filtrar los que tienen stock bajo (< 10)
      const productos = await getProductos();
      const bajoStock = productos.filter((p) => p.stock < 10 && !p.eliminado);
      setProductosStockBajo(bajoStock);
    } catch (err) {
      setError(
        "Error al cargar estadísticas: " +
          (err instanceof Error ? err.message : "Error desconocido"),
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Sistema de Ventas</h1>
            <div className="flex items-center gap-4">
              <span>Bienvenido, {user?.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
          {/* Menu de navegación */}
          <div className="flex gap-4">
            <a
              href="/dashboard"
              className="hover:bg-blue-700 px-4 py-2 rounded"
            >
              Dashboard
            </a>
            <a
              href="/productos"
              className="hover:bg-blue-700 px-4 py-2 rounded"
            >
              Productos
            </a>
            <a href="/ventas" className="hover:bg-blue-700 px-4 py-2 rounded">
              Ventas
            </a>
          </div>
        </div>
      </nav>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <button
            onClick={cargarEstadisticas}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Actualizar
          </button>
        </div>

        {/* Mensaje de error */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Estado de carga */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Cargando estadísticas...</p>
          </div>
        ) : (
          <>
            {/* Cards de estadísticas principales */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Card 1: Total vendido hoy */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-gray-600 mb-2">
                  Total Vendido Hoy
                </h3>
                <p className="text-3xl font-bold text-blue-600">
                  ${estadisticas.totalVentas.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  En {estadisticas.cantidadVentas} venta
                  {estadisticas.cantidadVentas !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Card 2: Cantidad de ventas */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-gray-600 mb-2">Ventas del Día</h3>
                <p className="text-3xl font-bold text-green-600">
                  {estadisticas.cantidadVentas}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {estadisticas.cantidadVentas === 0
                    ? "Sin ventas aún"
                    : "Transacciones registradas"}
                </p>
              </div>

              {/* Card 3: Productos con stock bajo */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-gray-600 mb-2">
                  Stock Bajo (&lt;10)
                </h3>
                <p className="text-3xl font-bold text-red-600">
                  {productosStockBajo.length}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Productos por reabastecer
                </p>
              </div>
            </div>

            {/* Sección de productos con stock bajo */}
            {productosStockBajo.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4 text-red-600">
                  ⚠️ Productos con Stock Bajo
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Nombre</th>
                        <th className="text-left p-2">Categoría</th>
                        <th className="text-right p-2">Stock Actual</th>
                        <th className="text-right p-2">Precio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productosStockBajo.map((producto) => (
                        <tr
                          key={producto.id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-2 font-semibold">
                            {producto.nombre}
                          </td>
                          <td className="p-2">{producto.categoria}</td>
                          <td className="text-right p-2">
                            <span className="bg-red-100 text-red-800 px-3 py-1 rounded font-bold">
                              {producto.stock}
                            </span>
                          </td>
                          <td className="text-right p-2">
                            ${producto.precio.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Mensaje cuando todo está bien */}
            {productosStockBajo.length === 0 && (
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <p className="text-green-700">
                  ✓ Todos los productos tienen stock suficiente
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
