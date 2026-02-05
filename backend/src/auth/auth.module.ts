/**
 * auth.module.ts
 *
 * Los módulos en NestJS son contenedores de funcionalidad relacionada.
 * Este módulo agrupa todo lo relacionado con autenticación.
 *
 * Un módulo debe importar, declarar y exportar sus componentes.
 */

import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

/**
 * @Module()
 * Esto define un módulo NestJS
 */
@Module({
  // imports: Módulos que necesitamos importar
  imports: [
    /**
     * JwtModule.register()
     *
     * Configuramos el módulo JWT aquí
     *
     * secret: La clave secreta para firmar los tokens
     * (En producción esto debe estar en variables de entorno)
     *
     * signOptions.expiresIn: Cuándo expiran los tokens
     * (Podemos sobreescribir esto en cada token)
     */
    JwtModule.register({
      secret: 'tu_clave_secreta_super_segura', // TODO: Mover a .env
      signOptions: { expiresIn: '24h' },
    }),
  ],
  // providers: Los servicios que este módulo proporciona
  providers: [AuthService],
  // controllers: Los controladores de este módulo
  controllers: [AuthController],
  // exports: Lo que otros módulos pueden usar de este módulo
  exports: [AuthService],
})
export class AuthModule {}
