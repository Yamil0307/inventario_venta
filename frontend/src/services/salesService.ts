/**
 * salesService.ts
 *
 * Servicio de Ventas para el Frontend
 * Centraliza todas las llamadas al API de ventas
 */

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export interface VentaProducto {
  productoId: string;
  nombre: string;
  cantidad: number;
  precio: number;
  subtotal: number;
}

export interface Venta {
  id: string;
  fecha: Date;
  usuarioId: string;
  productos: VentaProducto[];
  total: number;
}

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export const salesService = {
  /**
   * Registrar una nueva venta
   */
  async createVenta(
    usuarioId: string,
    productos: Array<{ productoId: string; cantidad: number }>,
  ): Promise<Venta> {
    try {
      const response = await axios.post<Venta>(
        `${API_URL}/sales`,
        { usuarioId, productos },
        { headers: getAuthHeaders() },
      );
      return response.data;
    } catch (error) {
      console.error("Error registrando venta:", error);
      throw error;
    }
  },

  /**
   * Obtener todas las ventas
   */
  async getVentas(): Promise<Venta[]> {
    try {
      const response = await axios.get<Venta[]>(`${API_URL}/sales`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error obteniendo ventas:", error);
      throw error;
    }
  },

  /**
   * Obtener una venta por ID
   */
  async getVentaById(id: string): Promise<Venta> {
    try {
      const response = await axios.get<Venta>(`${API_URL}/sales/${id}`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error obteniendo venta:", error);
      throw error;
    }
  },

  /**
   * Obtener ventas de hoy
   */
  async getVentasHoy(): Promise<Venta[]> {
    try {
      const response = await axios.get<Venta[]>(`${API_URL}/sales/hoy/todas`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error obteniendo ventas de hoy:", error);
      throw error;
    }
  },

  /**
   * Obtener total de ventas (todos los tiempos)
   */
  async getTotalVentas(): Promise<number> {
    try {
      const response = await axios.get<{ total: number }>(
        `${API_URL}/sales/estadisticas/total`,
        { headers: getAuthHeaders() },
      );
      return response.data.total;
    } catch (error) {
      console.error("Error obteniendo total:", error);
      throw error;
    }
  },

  /**
   * Obtener total de ventas de hoy
   */
  async getTotalVentasHoy(): Promise<number> {
    try {
      const response = await axios.get<{ totalHoy: number }>(
        `${API_URL}/sales/estadisticas/total-hoy`,
        { headers: getAuthHeaders() },
      );
      return response.data.totalHoy;
    } catch (error) {
      console.error("Error obteniendo total hoy:", error);
      throw error;
    }
  },

  /**
   * Obtener producto más vendido
   */
  async getProductoMasVendido(): Promise<{
    productoId: string;
    nombre: string;
    cantidadVendida: number;
  } | null> {
    try {
      const response = await axios.get<{
        productoId: string;
        nombre: string;
        cantidadVendida: number;
      }>(`${API_URL}/sales/estadisticas/mas-vendido`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error obteniendo producto más vendido:", error);
      throw error;
    }
  },
};

// Exportar funciones individuales
export const createVenta = salesService.createVenta;
export const getVentas = salesService.getVentas;
export const getVentaById = salesService.getVentaById;
export const getVentasHoy = salesService.getVentasHoy;
export const getTotalVentas = salesService.getTotalVentas;
export const getTotalVentasHoy = salesService.getTotalVentasHoy;
export const getProductoMasVendido = salesService.getProductoMasVendido;
