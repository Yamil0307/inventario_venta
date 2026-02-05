/**
 * LoginPage.tsx
 *
 * Página de login
 * Aquí el usuario inicia sesión con sus credenciales
 *
 * Funcionalidad:
 * - Formulario con email y password
 * - Validación básica
 * - Llamada al API
 * - Redirigir al dashboard si es exitoso
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function LoginPage() {
  // Estados para el formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Hook para navegar entre páginas
  const navigate = useNavigate();

  /**
   * Manejar el envío del formulario
   *
   * @param e - Evento del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevenir recarga de página

    // Limpiar errores previos
    setError("");

    // Validación básica
    if (!email || !password) {
      setError("Email y contraseña son obligatorios");
      return;
    }

    try {
      setLoading(true);
      // Llamar al servicio de login
      await login(email, password);
      // Si es exitoso, redirigir al dashboard
      navigate("/dashboard");
    } catch (err: any) {
      // Si hay error, mostrar mensaje
      setError(
        err.response?.data?.message ||
          "Error al iniciar sesión. Verifica tus credenciales.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Iniciar Sesión</h1>

        {/* Mostrar errores */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          {/* Campo Email */}
          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="tu@email.com"
              disabled={loading}
            />
          </div>

          {/* Campo Contraseña */}
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••"
              disabled={loading}
            />
          </div>

          {/* Botón Login */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </button>
        </form>

        {/* Link a Registro */}
        <p className="mt-4 text-center text-gray-600">
          ¿No tienes cuenta?{" "}
          <a
            href="/register"
            className="text-blue-600 font-bold hover:underline"
          >
            Regístrate aquí
          </a>
        </p>
      </div>
    </div>
  );
}
