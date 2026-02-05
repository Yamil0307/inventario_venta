/**
 * auth.controller.ts
 *
 * Este controlador maneja las rutas HTTP de autenticación.
 * Es como el "recepcionista" que recibe las peticiones.
 *
 * Las rutas que exponemos aquí:
 * - POST /auth/register
 * - POST /auth/login
 */

import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

/**
 * CreateUserDto
 *
 * DTO = Data Transfer Object
 * Es una clase que define qué datos esperamos recibir
 * y ayuda con validación y seguridad de tipos
 */
class CreateUserDto {
  email: string;
  password: string;
}

class LoginDto {
  email: string;
  password: string;
}

/**
 * @Controller('auth')
 * Esto significa que todas las rutas de este controlador
 * empezarán con /auth
 *
 * Ejemplo:
 * - POST /auth/register
 * - POST /auth/login
 */
@Controller('auth')
export class AuthController {
  // Inyectamos el AuthService en el constructor
  // NestJS automáticamente lo instancia para nosotros
  constructor(private authService: AuthService) {}

  /**
   * Endpoint para registrar un nuevo usuario
   *
   * @Post('register')
   * Esto define que es un POST a /auth/register
   *
   * @Body() - Extrae el cuerpo de la petición
   * El cuerpo debe tener: { email, password }
   */
  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    // Llamamos al servicio para registrar el usuario
    // El servicio maneja toda la lógica
    return this.authService.register(
      createUserDto.email,
      createUserDto.password,
    );
  }

  /**
   * Endpoint para login de usuario
   *
   * @Post('login')
   * Esto define que es un POST a /auth/login
   */
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    // Llamamos al servicio para hacer login
    return this.authService.login(loginDto.email, loginDto.password);
  }
}
