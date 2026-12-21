import { LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";

interface TopBarProps {
  onMenuToggle: () => void;
}

export const TopBar = ({ onMenuToggle }: TopBarProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initial = user?.email?.[0]?.toUpperCase() ?? "A";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true, state: null });
  };

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-slate-200 bg-surface text-ink">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onMenuToggle}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-ink transition-colors hover:bg-surface-raised lg:hidden cursor-pointer"
            aria-label="Abrir menú"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <p className="text-sm font-medium text-ink-secondary truncate">
            Panel administrativo
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2.5 text-sm text-ink-secondary">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-xs font-semibold text-accent">
              {initial}
            </span>
            <span className="max-w-[180px] truncate font-medium text-ink">
              {user?.email ?? "Administrador"}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-ink-secondary transition-colors hover:border-red-200 hover:bg-red-50 hover:text-negative cursor-pointer"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
    </header>
  );
};
