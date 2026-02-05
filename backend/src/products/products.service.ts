/**
 * products.service.ts
 *
 * Servicio de Productos
 * Aquí está toda la lógica de negocio de productos:
 * - Crear producto
 * - Listar productos
 * - Editar producto
 * - Eliminar (soft delete)
 *
 * Por ahora usaremos datos en memoria
 * Después lo conectaremos a Prisma + BD
 */

import { Injectable } from '@nestjs/common';

/**
 * Interface Producto
 * Define la estructura de un producto
 *
 * - id: Identificador único
 * - nombre: Nombre del producto
 * - precio: Precio de venta
 * - stock: Cantidad disponible
 * - categoria: Categoría del producto (ej: "Bebidas", "Comidas")
 * - activo: Si está disponible para vender
 * - eliminado: Para soft delete (no se borra de BD, solo se marca como eliminado)
 */
export class Producto {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
  activo: boolean;
  eliminado: boolean;
}

/**
 * DTO para crear un producto
 * DTO = Data Transfer Object
 * Define qué datos recibimos del cliente
 */
export class CreateProductoDto {
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

/**
 * DTO para editar un producto
 * Todos los campos son opcionales porque podría editar solo algunos
 */
export class UpdateProductoDto {
  nombre?: string;
  precio?: number;
  stock?: number;
  categoria?: string;
  activo?: boolean;
}

@Injectable()
export class ProductosService {
  /**
   * Array para almacenar productos en memoria
   * En producción esto será la base de datos
   */
  private productos: Producto[] = [];
  private idCounter = 1;

  /**
   * Crear un nuevo producto
   *
   * @param createProductoDto - Datos del producto a crear
   * @returns El producto creado
   */
  create(createProductoDto: CreateProductoDto): Producto {
    const nuevoProducto: Producto = {
      id: this.idCounter.toString(),
      ...createProductoDto,
      activo: true,
      eliminado: false,
    };

    this.productos.push(nuevoProducto);
    this.idCounter++;

    return nuevoProducto;
  }

  /**
   * Listar todos los productos activos
   * No mostrar los eliminados (soft delete)
   *
   * @returns Array de productos
   */
  findAll(): Producto[] {
    // Filtrar solo productos que no están eliminados
    return this.productos.filter((p) => !p.eliminado);
  }

  /**
   * Buscar un producto por ID
   *
   * @param id - ID del producto
   * @returns El producto encontrado o error
   */
  findOne(id: string): Producto {
    const producto = this.productos.find((p) => p.id === id && !p.eliminado);

    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    return producto;
  }

  /**
   * Actualizar un producto
   *
   * @param id - ID del producto a actualizar
   * @param updateProductoDto - Datos a actualizar
   * @returns El producto actualizado
   */
  update(id: string, updateProductoDto: UpdateProductoDto): Producto {
    const producto = this.findOne(id);

    // Actualizar solo los campos que vienen en el DTO
    Object.assign(producto, updateProductoDto);

    return producto;
  }

  /**
   * Eliminar un producto (soft delete)
   *
   * No lo borramos realmente, solo lo marcamos como eliminado
   * Esto mantiene el historial de datos
   *
   * @param id - ID del producto a eliminar
   * @returns Mensaje de confirmación
   */
  remove(id: string): { message: string } {
    const producto = this.findOne(id);
    producto.eliminado = true;

    return { message: 'Producto eliminado exitosamente' };
  }
  /**
   * Descontar stock de un producto
   * Se usa cuando se realiza una venta
   *
   * @param id - ID del producto
   * @param cantidad - Cantidad a descontar
   * @returns El producto después del descuento
   */
  descontarStock(id: string, cantidad: number): Producto {
    const producto = this.findOne(id);

    if (producto.stock < cantidad) {
      throw new Error('Stock insuficiente');
    }

    producto.stock -= cantidad;
    return producto;
  }
}
