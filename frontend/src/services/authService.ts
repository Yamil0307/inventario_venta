/**
 * authService.ts
 *
 * Este servicio maneja todas las llamadas al API de autenticación
 * Centraliza la lógica de comunicación con el backend
 *
 * Aquí hacemos:
 * - Registro de usuario
 * - Login de usuario
 * - Guardar token en localStorage
 */

import axios from "axios";

// URL base del API backend
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

/**
 * Interface para definir el formato de respuesta del login/registro
 * Esto ayuda con type safety en TypeScript
 */
interface AuthResponse {
  message: string;
  user: {
    id: string;
    email: string;
  };
  token: string;
}

/**
 * Función para registrar un nuevo usuario
 *
 * @param email - Email del usuario
 * @param password - Contraseña del usuario
 * @returns Respuesta del servidor con token
 */
export async function register(
  email: string,
  password: string,
): Promise<AuthResponse> {
  try {
    // Hacer POST a /auth/register con email y password
    const response = await axios.post<AuthResponse>(
      `${API_URL}/auth/register`,
      {
        email,
        password,
      },
    );

    // Si es exitoso, guardar el token en localStorage
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      // También guardar el usuario para acceso rápido
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error) {
    // Si hay error, lanzar excepción con mensaje
    console.error("Error en registro:", error);
    throw error;
  }
}

/**
 * Función para hacer login
 *
 * @param email - Email del usuario
 * @param password - Contraseña del usuario
 * @returns Respuesta del servidor con token
 */
export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  try {
    // Hacer POST a /auth/login con email y password
    const response = await axios.post<AuthResponse>(`${API_URL}/auth/login`, {
      email,
      password,
    });

    // Si es exitoso, guardar el token en localStorage
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error) {
    console.error("Error en login:", error);
    throw error;
  }
}

/**
 * Obtener el token guardado del localStorage
 *
 * @returns Token JWT o null si no existe
 */
export function getToken(): string | null {
  return localStorage.getItem("token");
}

/**
 * Obtener el usuario guardado del localStorage
 *
 * @returns Usuario o null si no existe
 */
export function getUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

/**
 * Eliminar token y usuario del localStorage (logout)
 */
export function logout(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

/**
 * Verificar si el usuario está autenticado
 *
 * @returns true si existe token, false en caso contrario
 */
export function isAuthenticated(): boolean {
  return !!getToken();
}
