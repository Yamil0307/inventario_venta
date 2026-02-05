/**
 * sales.module.ts
 *
 * Módulo de Ventas
 * Agrupa todo lo relacionado con ventas
 */

import { Module } from '@nestjs/common';
import { SalesService } from './sales.service';
import { SalesController } from './sales.controller';
import { ProductosModule } from '../products/products.module';

/**
 * @Module()
 *
 * - imports: Necesitamos ProductosModule porque las ventas
 *   dependen de productos (para descontar stock)
 * - controllers: Los controladores de este módulo
 * - providers: Los servicios que proporciona
 * - exports: Lo que otros módulos pueden usar
 */
@Module({
  imports: [ProductosModule],
  controllers: [SalesController],
  providers: [SalesService],
  exports: [SalesService],
})
export class SalesModule {}
