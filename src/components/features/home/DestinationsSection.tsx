import { DestinationCard } from "./DestinationCard.tsx";
import cartagena from "../../../assets/destinations/cartagena.jpg";
import medellin from "../../../assets/destinations/medellin.jpg";
import sanAndres from "../../../assets/destinations/san-andres.jpg";

export const DestinationsSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-20 sm:pb-24 w-full">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink">
          Destinos destacados
        </h2>
        <p className="text-sm sm:text-base text-ink-secondary mt-1.5">
          Rutas frecuentes en Colombia
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <DestinationCard city="Cartagena" code="CTG" image={cartagena} />
        <DestinationCard city="Medellín" code="MDE" image={medellin} />
        <DestinationCard city="San Andrés" code="ADZ" image={sanAndres} />
      </div>
    </section>
  );
};
