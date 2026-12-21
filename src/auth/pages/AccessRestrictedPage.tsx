import { Link, useNavigate } from "react-router-dom";
import bgImage from "../../assets/backgrounds/sky-background.png";
import { Logo } from "../../components/icons/Logo";
import { useAuth } from "../hooks/useAuth";

export const AccessRestrictedPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleChangeAccount = () => {
    logout();
    navigate("/login", { replace: true, state: null });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-navy-deep px-4 py-10 text-white sm:px-6 lg:px-8 flex items-center justify-center">
      <img
        src={bgImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-navy-deep/75" />

      <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center">
        <Logo />
        <div className="mt-8 w-full rounded-2xl border border-slate-200 bg-surface px-6 py-8 text-ink sm:px-8">
          <p
            data-testid="access-restricted-label"
            className="text-xs font-medium text-ink-muted"
          >
            Acceso restringido
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.015em] text-ink">
            No tienes permisos
          </h1>
          <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
            Tu sesión está activa, pero tu usuario no tiene el rol de
            administrador requerido para acceder a este panel.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-11 rounded-lg bg-accent px-5 text-sm font-medium text-navy transition-colors hover:bg-accent-hover"
            >
              Volver al inicio
            </Link>
            <button
              type="button"
              onClick={handleChangeAccount}
              className="inline-flex items-center justify-center min-h-11 rounded-lg border border-slate-300 px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-raised cursor-pointer"
            >
              Cambiar de cuenta
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
