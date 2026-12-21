import { Link } from "react-router-dom";
import { Logo } from "../icons/Logo.tsx";

export const Footer = () => {
  return (
    <footer className="bg-navy-deep text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-start gap-3">
          <div className="text-white">
            <Logo compact />
          </div>
          <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
            Reserva, check-in digital y gestión de vuelos en un solo lugar
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium text-white mb-4">Vuelos</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                to="/"
                className="inline-flex items-center min-h-11 sm:min-h-9 text-slate-400 hover:text-white transition-colors"
              >
                Buscar vuelos
              </Link>
            </li>
            <li>
              <Link
                to="/manage"
                className="inline-flex items-center min-h-11 sm:min-h-9 text-slate-400 hover:text-white transition-colors"
              >
                Gestionar reserva
              </Link>
            </li>
            <li>
              <Link
                to="/check-in"
                className="inline-flex items-center min-h-11 sm:min-h-9 text-slate-400 hover:text-white transition-colors"
              >
                Check-in online
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium text-white mb-4">Servicios</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                to="/boarding"
                className="inline-flex items-center min-h-11 sm:min-h-9 text-slate-400 hover:text-white transition-colors"
              >
                Abordaje QR
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="inline-flex items-center min-h-11 sm:min-h-9 text-slate-400 hover:text-white transition-colors"
              >
                Mi cuenta
              </Link>
            </li>
            <li>
              <Link
                to="/login"
                className="inline-flex items-center min-h-11 sm:min-h-9 text-slate-400 hover:text-white transition-colors"
              >
                Iniciar sesión
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium text-white mb-4">Información</h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>Operación nacional e internacional</li>
            <li>Atención digital para pasajeros</li>
            <li>Términos y privacidad</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Falcon Airlines</p>
          <p>Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
};
