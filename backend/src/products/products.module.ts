/**
 * products.module.ts
 *
 * Módulo de Productos
 * Agrupa todo lo relacionado con productos
 */

import { Module } from '@nestjs/common';
import { ProductosService } from './products.service';
import { ProductosController } from './products.controller';

/**
 * @Module()
 * Define el módulo
 *
 * - controllers: Los controladores que maneja este módulo
 * - providers: Los servicios que proporciona
 * - exports: Lo que otros módulos pueden usar
 */
@Module({
  controllers: [ProductosController],
  providers: [ProductosService],
  exports: [ProductosService],
})
export class ProductosModule {}
