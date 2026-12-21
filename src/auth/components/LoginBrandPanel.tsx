import { CheckCircle2, FileText, Ticket } from "lucide-react";
import { Logo } from "../../components/icons/Logo";

const FEATURES = [
  {
    icon: Ticket,
    title: "Historial de reservas",
    description: "Consulta tus vuelos y códigos de reserva desde un solo lugar",
  },
  {
    icon: CheckCircle2,
    title: "Check-in y asientos",
    description: "Elige tu ubicación en cabina y descarga tu pase de abordar",
  },
  {
    icon: FileText,
    title: "Datos de pasajero",
    description: "Mantén tu información lista para reservar más rápido",
  },
];

export const LoginBrandPanel = () => {
  return (
    <div className="hidden min-h-[540px] flex-col justify-between bg-navy p-10 text-white lg:flex">
      <Logo />

      <div>
        <p className="text-xs font-medium text-accent">Falcon Airlines</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] leading-tight text-white">
          Gestiona tus vuelos desde una sola cuenta
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
          Revisa itinerarios, realiza tu check-in digital y accede a tus pases
          de abordar cuando los necesites
        </p>
      </div>

      <ul className="space-y-4 border-t border-white/10 pt-6">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-accent">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-medium text-white">{item.title}</p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
