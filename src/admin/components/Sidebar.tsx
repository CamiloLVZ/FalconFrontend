import type { ComponentType } from "react";
import {
  CalendarPlus,
  CheckSquare,
  MapPin,
  Plane,
  QrCode,
  Route,
  Ticket,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { Logo } from "../../components/icons/Logo.tsx";

interface NavItem {
  label: string;
  path: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
}

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const navItems: NavItem[] = [
  { label: "Aeronaves", path: "/admin/aircraft", icon: Plane },
  { label: "Aeropuertos", path: "/admin/locations", icon: MapPin },
  { label: "Rutas", path: "/admin/routes", icon: Route },
  { label: "Vuelos", path: "/admin/flights", icon: Plane },
  {
    label: "Generación de vuelos",
    path: "/admin/flight-generation",
    icon: CalendarPlus,
  },
  { label: "Reservas", path: "/admin/reservations", icon: Ticket },
  { label: "Pasajeros", path: "/admin/passengers", icon: Users },
  { label: "Usuarios", path: "/admin/users", icon: UserCog },
  { label: "Check-in", path: "/admin/checkin", icon: CheckSquare },
  { label: "Abordaje", path: "/admin/boarding", icon: QrCode },
];

export const Sidebar = ({ mobileOpen, onMobileClose }: SidebarProps) => {
  const renderNavContent = (isMobile: boolean) => (
    <aside className="flex h-full w-64 flex-col bg-navy text-slate-100 border-r border-white/10">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5 shrink-0">
        <Logo compact />
        {isMobile && (
          <button
            type="button"
            onClick={onMobileClose}
            aria-label="Cerrar menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      <div className="px-5 pt-6 pb-3" data-testid="admin-sidebar-header">
        <p className="text-xs font-medium text-slate-400">Control de flota</p>
        <p className="mt-0.5 text-sm font-semibold text-white">
          Operaciones globales
        </p>
      </div>

      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 pb-6"
        data-testid="admin-sidebar-nav"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              data-testid={
                isMobile
                  ? `admin-nav-${item.path.replace("/admin/", "")}`
                  : mobileOpen
                    ? undefined
                    : `admin-nav-${item.path.replace("/admin/", "")}`
              }
              onClick={onMobileClose}
              className={({ isActive }) =>
                `flex min-h-11 lg:min-h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/12 text-accent border border-white/10"
                    : "text-slate-300 hover:bg-white/6 hover:text-white border border-transparent"
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        {renderNavContent(false)}
      </div>

      {/* Mobile: overlay sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            className="absolute inset-0 bg-navy-deep/60 border-0 p-0 cursor-default"
            onClick={onMobileClose}
            aria-label="Cerrar menú"
            type="button"
          />
          <div className="relative h-full w-64 shadow-[0_12px_32px_rgba(7,19,30,0.4)]">
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
