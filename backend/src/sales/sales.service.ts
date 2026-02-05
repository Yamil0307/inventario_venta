/**
 * sales.service.ts
 *
 * Servicio de Ventas
 * Aquí está toda la lógica de negocio de ventas:
 * - Registrar una venta
 * - Descontar stock de productos
 * - Validar stock suficiente
 * - Listar ventas
 *
 * Estructura:
 * Una Venta contiene:
 * - id: Identificador único
 * - fecha: Cuándo se hizo la venta
 * - total: Monto total
 * - usuarioId: Quién hizo la venta
 * - productos: Array de VentaProducto (qué se vendió)
 */

import { Injectable } from '@nestjs/common';
import { ProductosService } from '../products/products.service';

/**
 * VentaProducto
 * Representa un producto dentro de una venta
 *
 * Ejemplo: En una venta vendimos 2 cafés a $2.50 cada uno
 */
export interface VentaProducto {
  productoId: string;
  nombre: string;
  cantidad: number;
  precio: number; // Precio al momento de la venta
  subtotal: number; // cantidad * precio
}

/**
 * Venta
 * Una venta completa con todos sus detalles
 */
export interface Venta {
  id: string;
  fecha: Date;
  usuarioId: string;
  productos: VentaProducto[];
  total: number;
}

/**
 * DTO para crear una venta
 * Lo que recibimos del cliente
 *
 * Ejemplo:
 * {
 *   "usuarioId": "1",
 *   "productos": [
 *     { "productoId": "1", "cantidad": 2 },
 *     { "productoId": "2", "cantidad": 1 }
 *   ]
 * }
 */
export class CreateVentaDto {
  usuarioId: string;
  productos: Array<{
    productoId: string;
    cantidad: number;
  }>;
}

@Injectable()
export class SalesService {
  /**
   * Array para almacenar ventas en memoria
   * En producción será la base de datos
   */
  private ventas: Venta[] = [];
  private idCounter = 1;

  /**
   * Inyectamos el servicio de productos
   * Lo necesitamos para:
   * 1. Obtener detalles del producto
   * 2. Descontar stock
   * 3. Validar que haya stock suficiente
   */
  constructor(private productosService: ProductosService) {}

  /**
   * Registrar una nueva venta
   *
   * Pasos:
   * 1. Validar que todos los productos existan
   * 2. Validar que haya stock suficiente de cada uno
   * 3. Descontar el stock
   * 4. Guardar la venta
   * 5. Retornar la venta creada
   *
   * @param createVentaDto - Datos de la venta a crear
   * @returns La venta creada
   */
  create(createVentaDto: CreateVentaDto): Venta {
    let total = 0;
    const productosVenta: VentaProducto[] = [];

    /**
     * Recorrer cada producto en la venta
     * Validar y calcular
     */
    for (const item of createVentaDto.productos) {
      // 1. Obtener el producto
      const producto = this.productosService.findOne(item.productoId);

      // 2. Validar stock suficiente
      if (producto.stock < item.cantidad) {
        throw new Error(
          `Stock insuficiente para ${producto.nombre}. ` +
            `Disponible: ${producto.stock}, Solicitado: ${item.cantidad}`,
        );
      }

      // 3. Calcular subtotal de este producto
      const subtotal = item.cantidad * producto.precio;
      total += subtotal;

      // 4. Agregar a la lista de productos de la venta
      productosVenta.push({
        productoId: producto.id,
        nombre: producto.nombre,
        cantidad: item.cantidad,
        precio: producto.precio,
        subtotal,
      });

      // 5. Descontar el stock del producto
      this.productosService.descontarStock(item.productoId, item.cantidad);
    }

    /**
     * Crear la venta
     */
    const nuevaVenta: Venta = {
      id: this.idCounter.toString(),
      fecha: new Date(),
      usuarioId: createVentaDto.usuarioId,
      productos: productosVenta,
      total,
    };

    this.ventas.push(nuevaVenta);
    this.idCounter++;

    return nuevaVenta;
  }

  /**
   * Listar todas las ventas
   *
   * @returns Array de ventas
   */
  findAll(): Venta[] {
    return this.ventas;
  }

  /**
   * Obtener una venta por ID
   *
   * @param id - ID de la venta
   * @returns La venta encontrada
   */
  findOne(id: string): Venta {
    const venta = this.ventas.find((v) => v.id === id);

    if (!venta) {
      throw new Error('Venta no encontrada');
    }

    return venta;
  }

  /**
   * Obtener ventas de un usuario específico
   * Útil para ver el historial de ventas de un vendedor
   *
   * @param usuarioId - ID del usuario
   * @returns Array de ventas del usuario
   */
  findByUsuario(usuarioId: string): Venta[] {
    return this.ventas.filter((v) => v.usuarioId === usuarioId);
  }

  /**
   * Obtener ventas de un día específico
   * Útil para ver ventas del día
   *
   * @param fecha - Fecha a filtrar (sin hora)
   * @returns Array de ventas de ese día
   */
  findByFecha(fecha: Date): Venta[] {
    return this.ventas.filter((v) => {
      const ventaFecha = new Date(v.fecha);
      return (
        ventaFecha.getFullYear() === fecha.getFullYear() &&
        ventaFecha.getMonth() === fecha.getMonth() &&
        ventaFecha.getDate() === fecha.getDate()
      );
    });
  }

  /**
   * Obtener ventas de hoy
   *
   * @returns Array de ventas de hoy
   */
  findToday(): Venta[] {
    return this.findByFecha(new Date());
  }

  /**
   * Calcular total de ventas de un período
   *
   * @returns Total en dinero
   */
  getTotalVentas(): number {
    return this.ventas.reduce((sum, venta) => sum + venta.total, 0);
  }

  /**
   * Calcular total de ventas de hoy
   *
   * @returns Total en dinero de hoy
   */
  getTotalVentasHoy(): number {
    return this.findToday().reduce((sum, venta) => sum + venta.total, 0);
  }

  /**
   * Obtener el producto más vendido
   *
   * @returns { productoId, nombre, cantidadVendida }
   */
  getProductoMasVendido(): {
    productoId: string;
    nombre: string;
    cantidadVendida: number;
  } | null {
    const productoCounts: {
      [key: string]: { nombre: string; cantidad: number };
    } = {};

    // Contar todas las ventas de cada producto
    for (const venta of this.ventas) {
      for (const producto of venta.productos) {
        if (!productoCounts[producto.productoId]) {
          productoCounts[producto.productoId] = {
            nombre: producto.nombre,
            cantidad: 0,
          };
        }
        productoCounts[producto.productoId].cantidad += producto.cantidad;
      }
    }

    // Encontrar el que más se vendió
    let masVendido: {
      productoId: string;
      nombre: string;
      cantidadVendida: number;
    } | null = null;
    let maxCantidad = 0;

    for (const [productoId, data] of Object.entries(productoCounts)) {
      if (data.cantidad > maxCantidad) {
        maxCantidad = data.cantidad;
        masVendido = {
          productoId,
          nombre: data.nombre,
          cantidadVendida: data.cantidad,
        };
      }
    }

    return masVendido;
  }
}
