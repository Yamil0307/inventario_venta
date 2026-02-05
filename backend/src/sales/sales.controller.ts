/**
 * sales.controller.ts
 *
 * Controlador de Ventas
 * Define los endpoints HTTP:
 * - POST /api/sales - Registrar venta
 * - GET /api/sales - Listar todas las ventas
 * - GET /api/sales/:id - Obtener una venta
 * - GET /api/sales/usuario/:usuarioId - Ventas de un usuario
 * - GET /api/sales/hoy - Ventas de hoy
 * - GET /api/sales/estadisticas/total - Total de ventas
 * - GET /api/sales/estadisticas/mas-vendido - Producto más vendido
 */

import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { SalesService, CreateVentaDto, Venta } from './sales.service';

/**
 * @Controller('sales')
 * Todas las rutas aquí empezarán con /api/sales
 */
@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  /**
   * POST /api/sales
   * Registrar una nueva venta
   *
   * Body esperado:
   * {
   *   "usuarioId": "1",
   *   "productos": [
   *     { "productoId": "1", "cantidad": 2 },
   *     { "productoId": "2", "cantidad": 1 }
   *   ]
   * }
   *
   * Respuesta:
   * {
   *   "id": "1",
   *   "fecha": "2026-02-04T...",
   *   "usuarioId": "1",
   *   "productos": [...],
   *   "total": 9.50
   * }
   */
  @Post()
  create(@Body() createVentaDto: CreateVentaDto): Venta | { error: string } {
    try {
      return this.salesService.create(createVentaDto);
    } catch (error: any) {
      return { error: error.message };
    }
  }

  /**
   * GET /api/sales
   * Listar todas las ventas
   */
  @Get()
  findAll(): Venta[] {
    return this.salesService.findAll();
  }

  /**
   * GET /api/sales/:id
   * Obtener una venta específica
   */
  @Get(':id')
  findOne(@Param('id') id: string): Venta | { error: string } {
    try {
      return this.salesService.findOne(id);
    } catch (error: any) {
      return { error: error.message };
    }
  }

  /**
   * GET /api/sales/usuario/:usuarioId
   * Obtener ventas de un usuario
   */
  @Get('usuario/:usuarioId')
  findByUsuario(@Param('usuarioId') usuarioId: string): Venta[] {
    return this.salesService.findByUsuario(usuarioId);
  }

  /**
   * GET /api/sales/hoy
   * Obtener ventas de hoy
   */
  @Get('hoy/todas')
  findToday(): Venta[] {
    return this.salesService.findToday();
  }

  /**
   * GET /api/sales/estadisticas/total
   * Obtener total de ventas
   */
  @Get('estadisticas/total')
  getTotalVentas(): { total: number } {
    return { total: this.salesService.getTotalVentas() };
  }

  /**
   * GET /api/sales/estadisticas/total-hoy
   * Obtener total de ventas de hoy
   */
  @Get('estadisticas/total-hoy')
  getTotalVentasHoy(): { totalHoy: number } {
    return { totalHoy: this.salesService.getTotalVentasHoy() };
  }

  /**
   * GET /api/sales/estadisticas/mas-vendido
   * Obtener producto más vendido
   */
  @Get('estadisticas/mas-vendido')
  getProductoMasVendido(): any {
    return this.salesService.getProductoMasVendido();
  }
}
