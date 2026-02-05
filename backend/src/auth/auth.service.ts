/**
 * auth.service.ts
 *
 * Este servicio maneja toda la lógica de autenticación.
 * Es como el "cerebro" de la autenticación.
 *
 * Aquí hacemos:
 * - Validar si un usuario existe
 * - Crear nuevos usuarios
 * - Generar tokens JWT
 * - Validar contraseñas
 */

import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

// Importar el servicio de usuarios (lo crearemos después)
// Por ahora es un placeholder
interface User {
  id: string;
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  // En el constructor inyectamos las dependencias
  // El JwtService nos permite crear y validar tokens
  constructor(private jwtService: JwtService) {}

  /**
   * Registrar un nuevo usuario
   *
   * @param email - Email del usuario
   * @param password - Contraseña del usuario (sin encriptar)
   * @returns Usuario creado con su token JWT
   */
  async register(email: string, password: string) {
    // 1. Validar que el email no exista (esto lo haremos después con BD)
    // 2. Encriptar la contraseña con bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);
    // El "10" es el "salt rounds" - cuantas veces se encripta
    // Más alto = más seguro pero más lento

    // 3. Crear el usuario (esto será con BD después)
    const user = {
      id: '1', // Será generado por la BD
      email,
      password: hashedPassword,
    };

    // 4. Generar el token JWT
    const token = this.generateToken(user);

    return {
      message: 'Usuario registrado exitosamente',
      user: {
        id: user.id,
        email: user.email,
      },
      token,
    };
  }

  /**
   * Login de usuario
   *
   * @param email - Email del usuario
   * @param password - Contraseña del usuario
   * @returns Token JWT si las credenciales son válidas
   */
  async login(email: string, password: string) {
    // 1. Buscar el usuario por email (será de BD después)
    const user: User = {
      id: '1',
      email,
      password: await bcrypt.hash('password123', 10), // Ejemplo
    };

    // 2. Validar que el usuario exista
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    // 3. Comparar la contraseña ingresada con la guardada (encriptada)
    const isPasswordValid = await bcrypt.compare(password, user.password);
    // bcrypt.compare automáticamente encripta la contraseña ingresada
    // y la compara con la versión encriptada guardada

    if (!isPasswordValid) {
      throw new Error('Contraseña incorrecta');
    }

    // 4. Si todo es correcto, generar el token
    const token = this.generateToken(user);

    return {
      message: 'Login exitoso',
      user: {
        id: user.id,
        email: user.email,
      },
      token,
    };
  }

  /**
   * Generar un token JWT
   *
   * El token contiene:
   * - El payload (datos del usuario)
   * - Una firma secreta (solo el servidor la conoce)
   * - Una fecha de expiración
   *
   * @param user - Usuario para el que generar el token
   * @returns Token JWT
   */
  private generateToken(user: User): string {
    // El payload es la información que queremos incluir en el token
    const payload = {
      sub: user.id, // "sub" = subject (ID del usuario)
      email: user.email,
    };

    // Generar el token con el payload y expiración de 24 horas
    return this.jwtService.sign(payload, {
      expiresIn: '24h',
    });
  }
}
