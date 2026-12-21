import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../../../assets/backgrounds/sky-background.png";
import { SearchBar } from "../search/SearchBar.tsx";
import type { FlightSearchParams } from "../../../types/flight.ts";
import type { AirportSearchOption } from "../../../types/airportSearch.ts";
import {
  getAvailableDestinations,
  getAvailableOrigins,
} from "../../../services/airportService.ts";

export const HeroSection = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState<FlightSearchParams>({
    origin: "",
    destination: "",
    date: "",
    status: "",
  });
  const [origins, setOrigins] = useState<AirportSearchOption[]>([]);
  const [destinations, setDestinations] = useState<AirportSearchOption[]>([]);
  const [originInput, setOriginInput] = useState("");
  const [destinationInput, setDestinationInput] = useState("");

  useEffect(() => {
    const loadOrigins = async () => {
      try {
        const data = await getAvailableOrigins();
        setOrigins(data);
      } catch (error) {
        console.error(error);
      }
    };
    loadOrigins();
  }, []);

  const loadDestinations = async (originCode: string) => {
    try {
      const data = await getAvailableDestinations(originCode);
      setDestinations(data);
      return data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  return (
    <section className="relative z-10 w-full min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] flex items-center bg-navy overflow-visible">
      {/* Background image */}
      <img
        src={bgImage}
        alt="Vista desde ventanilla sobre las nubes"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Calm dark scrim for reliable text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/75 via-navy/55 to-navy-deep/80" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-col items-center text-center gap-8 sm:gap-10 animate-falcon-enter">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2.25rem,6vw,4.25rem)] font-semibold tracking-[-0.025em] leading-[1.06] text-white">
            Vuela sin <span className="text-accent">límites</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-xl mx-auto leading-relaxed">
            Busca rutas directas, reserva tu vuelo y realiza tu check-in digital
            con pase de abordar en minutos
          </p>
        </div>

        {/* Search bar */}
        <div className="w-full max-w-4xl">
          <SearchBar
            filters={filters}
            origins={origins}
            destinations={destinations}
            originInput={originInput}
            destinationInput={destinationInput}
            setOriginInput={setOriginInput}
            setDestinationInput={setDestinationInput}
            onChange={setFilters}
            loadDestinations={loadDestinations}
            onSearch={() => {
              const cleanFilters: Record<string, string> = Object.fromEntries(
                Object.entries(filters).filter(([, value]) => value !== ""),
              );
              const params = new URLSearchParams(cleanFilters).toString();
              navigate(`/flights?${params}`);
            }}
          />
        </div>
      </div>
    </section>
  );
};
