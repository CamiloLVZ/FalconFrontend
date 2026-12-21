import { useEffect, useState } from "react";
import { LayoutGrid, LogOut, Menu, X } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "../icons/Logo.tsx";
import { useAuth } from "../../auth/hooks/useAuth";

const TABS = [
  { label: "Reservar", path: "/" },
  { label: "Gestionar", path: "/manage" },
  { label: "Check-in", path: "/check-in" },
  { label: "Abordaje", path: "/boarding" },
];

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = user?.roles.includes("ADMIN");
  const initial = user?.email?.[0]?.toUpperCase() ?? "U";

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu if viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    navigate("/login", { replace: true, state: null });
  };

  return (
    <header
      className="sticky top-0 z-30 bg-navy text-white border-b border-white/10"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1"
        >
          {TABS.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              end={tab.path === "/"}
              data-testid={
                mobileMenuOpen
                  ? undefined
                  : `navlink-${tab.label.toLowerCase()}`
              }
              className={({ isActive }) =>
                `inline-flex items-center h-10 px-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "text-accent bg-white/8"
                    : "text-slate-200 hover:text-white hover:bg-white/6"
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {isAuthenticated ? (
            <>
              {isAdmin ? (
                <NavLink
                  to="/admin"
                  data-testid={mobileMenuOpen ? undefined : "navlink-admin"}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 h-9 px-3 rounded-lg text-sm font-medium border transition-colors ${
                      isActive
                        ? "bg-accent text-navy border-accent"
                        : "border-white/20 text-slate-100 hover:border-white/40 hover:bg-white/6"
                    }`
                  }
                >
                  <LayoutGrid className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Panel admin</span>
                </NavLink>
              ) : (
                <NavLink
                  to="/profile"
                  data-testid={mobileMenuOpen ? undefined : "navlink-profile"}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 h-9 px-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      isActive
                        ? "bg-white/10 border-accent text-accent"
                        : "border-white/20 text-slate-100 hover:border-white/40 hover:bg-white/6"
                    }`
                  }
                >
                  <span className="w-6 h-6 rounded-md bg-accent text-navy text-xs font-semibold flex items-center justify-center select-none shrink-0">
                    {initial}
                  </span>
                  <span className="max-w-[160px] truncate">{user?.email}</span>
                </NavLink>
              )}

              <button
                type="button"
                onClick={handleLogout}
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
                data-testid={mobileMenuOpen ? undefined : "navlink-logout"}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 text-slate-200 hover:border-red-400/60 hover:text-red-300 hover:bg-white/6 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              data-testid={mobileMenuOpen ? undefined : "navlink-login"}
              className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-accent text-navy text-sm font-medium transition-colors hover:bg-accent-hover"
            >
              Iniciar sesión
            </NavLink>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" strokeWidth={1.5} />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-white/10 bg-navy-deep px-4 py-4 space-y-2"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {TABS.map((tab) => (
              <NavLink
                key={tab.path}
                to={tab.path}
                end={tab.path === "/"}
                data-testid={`navlink-${tab.label.toLowerCase()}`}
                className={({ isActive }) =>
                  `flex items-center min-h-11 px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/10 text-accent"
                      : "text-slate-200 hover:bg-white/6 hover:text-white"
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                {isAdmin ? (
                  <NavLink
                    to="/admin"
                    data-testid="navlink-admin"
                    className="flex items-center gap-2 min-h-11 px-3 rounded-lg border border-white/20 text-sm font-medium text-white hover:bg-white/8 transition-colors"
                  >
                    <LayoutGrid className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>Panel admin</span>
                  </NavLink>
                ) : (
                  <NavLink
                    to="/profile"
                    data-testid="navlink-profile"
                    className="flex items-center gap-2.5 min-h-11 px-3 rounded-lg border border-white/20 text-sm font-medium text-white hover:bg-white/8 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-md bg-accent text-navy text-xs font-semibold flex items-center justify-center shrink-0">
                      {initial}
                    </span>
                    <span className="truncate">{user?.email}</span>
                  </NavLink>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  data-testid="navlink-logout"
                  className="flex items-center gap-2 min-h-11 px-3 rounded-lg border border-white/15 text-sm font-medium text-slate-200 hover:border-red-400/60 hover:text-red-300 hover:bg-white/6 transition-colors cursor-pointer text-left"
                >
                  <LogOut className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Cerrar sesión</span>
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                data-testid="navlink-login"
                className="flex items-center justify-center min-h-11 px-4 rounded-lg bg-accent text-navy text-sm font-medium transition-colors hover:bg-accent-hover"
              >
                Iniciar sesión
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
