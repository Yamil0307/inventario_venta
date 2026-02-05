/**
 * products.controller.ts
 *
 * Controlador de Productos
 * Define los endpoints HTTP:
 * - POST /api/products - Crear
 * - GET /api/products - Listar
 * - GET /api/products/:id - Obtener uno
 * - PUT /api/products/:id - Editar
 * - DELETE /api/products/:id - Eliminar
 */

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import {
  ProductosService,
  CreateProductoDto,
  UpdateProductoDto,
  Producto,
} from './products.service';

/**
 * @Controller('products')
 * Todas las rutas aquí empezarán con /api/products
 */
@Controller('products')
export class ProductosController {
  // Inyectamos el servicio
  constructor(private readonly productosService: ProductosService) {}

  /**
   * POST /api/products
   * Crear un nuevo producto
   *
   * Body esperado:
   * {
   *   "nombre": "Café Americano",
   *   "precio": 2.50,
   *   "stock": 100,
   *   "categoria": "Bebidas"
   * }
   */
  @Post()
  create(@Body() createProductoDto: CreateProductoDto): Producto {
    return this.productosService.create(createProductoDto);
  }

  /**
   * GET /api/products
   * Listar todos los productos
   *
   * Respuesta:
   * [
   *   {
   *     "id": "1",
   *     "nombre": "Café",
   *     "precio": 2.50,
   *     "stock": 100,
   *     "categoria": "Bebidas",
   *     "activo": true,
   *     "eliminado": false
   *   }
   * ]
   */
  @Get()
  findAll(): Producto[] {
    return this.productosService.findAll();
  }

  /**
   * GET /api/products/:id
   * Obtener un producto específico por ID
   *
   * Parámetro: id (ej: /api/products/1)
   */
  @Get(':id')
  findOne(@Param('id') id: string): Producto {
    try {
      return this.productosService.findOne(id);
    } catch (error: any) {
      return { error: error.message } as any;
    }
  }

  /**
   * PUT /api/products/:id
   * Editar un producto
   *
   * Body esperado (todos opcionales):
   * {
   *   "nombre": "Café Premium",
   *   "precio": 3.50,
   *   "stock": 150,
   *   "categoria": "Bebidas",
   *   "activo": true
   * }
   */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateProductoDto: UpdateProductoDto,
  ): Producto {
    try {
      return this.productosService.update(id, updateProductoDto);
    } catch (error: any) {
      return { error: error.message } as any;
    }
  }

  /**
   * DELETE /api/products/:id
   * Eliminar un producto (soft delete)
   *
   * Respuesta:
   * {
   *   "message": "Producto eliminado exitosamente"
   * }
   */
  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    try {
      return this.productosService.remove(id);
    } catch (error: any) {
      return { message: error.message };
    }
  }
}
