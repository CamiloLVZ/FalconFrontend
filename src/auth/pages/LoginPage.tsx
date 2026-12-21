import { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import bgImage from "../../assets/backgrounds/sky-background.png";
import type { ApiErrorResponse } from "../../types/ApiError";
import { LoginBrandPanel } from "../components/LoginBrandPanel";
import { LoginForm } from "../components/LoginForm";
import { RegisterForm } from "../components/RegisterForm";
import { useAuth } from "../hooks/useAuth";
import { registerUser } from "../services/authService";
import type { LoginRequestDTO, RegisterRequest } from "../types/auth";
import { decodeJWT } from "../utils/tokens.utils";
import { AUTH_TOKEN_KEY } from "../constants/auth.constants";

const getDefaultPathForUser = (roles?: string[]): string =>
  roles?.includes("ADMIN") ? "/admin" : "/profile";

export const LoginPage = () => {
  const { user, isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>(null);
  const [registerSuccess, setRegisterSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    const destination = getDefaultPathForUser(user?.roles);
    return <Navigate to={destination} replace />;
  }

  const handleLoginSubmit = async (credentials: LoginRequestDTO) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await login(credentials);

      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      let userRoles: string[] = [];
      if (token) {
        try {
          const decoded = decodeJWT(token);
          userRoles = decoded.roles;
        } catch {
          // ignore error
        }
      }

      const destination = getDefaultPathForUser(userRoles);
      navigate(destination, { replace: true });
    } catch (unknownError) {
      if (axios.isAxiosError<ApiErrorResponse>(unknownError)) {
        setError(
          unknownError.response?.data.message ??
            "No se pudo iniciar sesión. Revisa tus credenciales.",
        );
      } else {
        setError("Ha ocurrido un error inesperado.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (data: RegisterRequest) => {
    try {
      setIsSubmitting(true);
      setError(null);
      setRegisterSuccess(null);

      await registerUser(data);

      try {
        await login(data);
        const token = localStorage.getItem(AUTH_TOKEN_KEY);
        let userRoles: string[] = [];
        if (token) {
          try {
            const decoded = decodeJWT(token);
            userRoles = decoded.roles;
          } catch {
            // ignore error
          }
        }
        const destination = getDefaultPathForUser(userRoles);
        navigate(destination, { replace: true });
      } catch {
        setRegisterSuccess(
          "Tu cuenta fue creada. Inicia sesión para continuar.",
        );
        setMode("login");
      }
    } catch (unknownError) {
      if (axios.isAxiosError<ApiErrorResponse>(unknownError)) {
        setError(
          unknownError.response?.data.message ??
            "No se pudo completar el registro. Intenta nuevamente.",
        );
      } else {
        setError("Ha ocurrido un error inesperado durante el registro.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const switchMode = (newMode: "login" | "register") => {
    setMode(newMode);
    setError(null);
    setRegisterSuccess(null);
  };

  return (
    <section className="relative flex-1 flex items-center bg-navy-deep px-4 py-10 sm:px-6 lg:px-8 overflow-hidden">
      <img
        src={bgImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-navy-deep/70" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_16px_40px_rgba(7,19,30,0.35)] lg:grid-cols-[1.05fr_0.95fr]">
        <LoginBrandPanel />

        <div className="flex min-h-[500px] flex-col justify-center px-6 py-8 sm:px-10 lg:px-12">
          {/* Mode Navigation Tabs */}
          <div className="mb-6 flex border-b border-slate-200 gap-6">
            <button
              type="button"
              data-testid="login-tab-button"
              onClick={() => switchMode("login")}
              className={`min-h-11 pb-2.5 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
                mode === "login"
                  ? "border-accent text-navy"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              data-testid="register-tab-button"
              onClick={() => switchMode("register")}
              className={`min-h-11 pb-2.5 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
                mode === "register"
                  ? "border-accent text-navy"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              Registrarse
            </button>
          </div>

          <div>
            <p className="text-xs font-medium text-ink-muted">Acceso a cuenta</p>
            <h1
              className="mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-ink"
              data-testid={mode === "login" ? "login-title" : "register-title"}
            >
              {mode === "login" ? "Iniciar sesión" : "Crear una cuenta"}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {mode === "login"
                ? "Ingresa tus credenciales para acceder a Falcon Airlines"
                : "Regístrate para reservar vuelos y administrar tus viajes"}
            </p>
          </div>

          {mode === "login" ? (
            <>
              <LoginForm
                error={error}
                isSubmitting={isSubmitting}
                onSubmit={handleLoginSubmit}
              />
              <p className="mt-6 text-center text-sm text-ink-secondary">
                ¿No tienes una cuenta?{" "}
                <button
                  type="button"
                  data-testid="switch-to-register-button"
                  onClick={() => switchMode("register")}
                  className="font-medium text-navy hover:underline cursor-pointer min-h-9"
                >
                  Regístrate aquí
                </button>
              </p>
            </>
          ) : (
            <>
              <RegisterForm
                error={error}
                success={registerSuccess}
                isSubmitting={isSubmitting}
                onSubmit={handleRegisterSubmit}
              />
              <p className="mt-6 text-center text-sm text-ink-secondary">
                ¿Ya tienes una cuenta?{" "}
                <button
                  type="button"
                  data-testid="switch-to-login-button"
                  onClick={() => switchMode("login")}
                  className="font-medium text-navy hover:underline cursor-pointer min-h-9"
                >
                  Inicia sesión aquí
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
