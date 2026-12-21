import { CheckCircle2, FileText } from "lucide-react";
import { ServiceCard } from "./ServiceCard.tsx";

export const ServicesSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 w-full">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink">
          Servicios de viaje
        </h2>
        <p className="text-sm sm:text-base text-ink-secondary mt-1.5">
          Completa los pasos previos al vuelo desde cualquier dispositivo
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <ServiceCard
          title="Check-in online"
          description="¿Listo para el despegue? Selecciona tu asiento y descarga tu pase de abordar"
          action="Realizar check-in"
          to="/check-in"
          icon={<CheckCircle2 className="w-[18px] h-[18px]" strokeWidth={1.5} />}
          dark
        />

        <ServiceCard
          title="Gestionar reserva"
          description="Consulta tu itinerario, revisa los datos de pasajeros o cancela una reserva"
          action="Gestionar reserva"
          to="/manage"
          icon={<FileText className="w-[18px] h-[18px]" strokeWidth={1.5} />}
        />
      </div>
    </section>
  );
};
