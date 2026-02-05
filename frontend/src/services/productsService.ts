/**
 * productsService.ts
 *
 * Servicio de Productos para el Frontend
 * Aquí centralizamos todas las llamadas al API de productos
 */

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
  activo: boolean;
  eliminado: boolean;
}

export class CreateProductoDto {
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;

  constructor(
    nombre: string,
    precio: number,
    stock: number,
    categoria: string,
  ) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
    this.categoria = categoria;
  }
}

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export const productsService = {
  async getProductos(): Promise<Producto[]> {
    try {
      const response = await axios.get<Producto[]>(`${API_URL}/products`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error obteniendo productos:", error);
      throw error;
    }
  },

  async createProducto(data: any): Promise<Producto> {
    try {
      const response = await axios.post<Producto>(`${API_URL}/products`, data, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error creando producto:", error);
      throw error;
    }
  },

  async updateProducto(id: string, data: any): Promise<Producto> {
    try {
      const response = await axios.put<Producto>(
        `${API_URL}/products/${id}`,
        data,
        { headers: getAuthHeaders() },
      );
      return response.data;
    } catch (error) {
      console.error("Error editando producto:", error);
      throw error;
    }
  },

  async deleteProducto(id: string): Promise<{ message: string }> {
    try {
      const response = await axios.delete<{ message: string }>(
        `${API_URL}/products/${id}`,
        { headers: getAuthHeaders() },
      );
      return response.data;
    } catch (error) {
      console.error("Error eliminando producto:", error);
      throw error;
    }
  },
};

// Exportar funciones individuales para compatibilidad
export const getProductos = productsService.getProductos;
export const createProducto = productsService.createProducto;
export const updateProducto = productsService.updateProducto;
export const deleteProducto = productsService.deleteProducto;
