import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { searchFlights } from "../services/flightService";
import {
  getAvailableOrigins,
  getAvailableDestinations,
} from "../services/airportService";
import type { CleanFilters, Flight, FlightSearchParams } from "../types/flight";
import type { AirportSearchOption } from "../types/airportSearch.ts";
import { FlightCard } from "../components/features/flights/FlightCard.tsx";
import { SearchBar } from "../components/features/search/SearchBar";
import { LoadingScreen } from "../components/common/LoadingScreen.tsx";
import { ErrorScreen } from "../components/common/ErrorScreen.tsx";

const formatAirportLabel = (airport: AirportSearchOption) => {
  return `${airport.city} (${airport.iataCode})`;
};

const shiftDate = (dateStr: string, days: number): string => {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day + days);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${mm}-${dd}`;
};

export const FlightsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [origins, setOrigins] = useState<AirportSearchOption[]>([]);
  const [destinations, setDestinations] = useState<AirportSearchOption[]>([]);

  const [searchFilters, setSearchFilters] = useState<FlightSearchParams>({
    origin: "",
    destination: "",
    date: "",
    status: "",
  });

  const [appliedDisplay, setAppliedDisplay] = useState({
    origin: "",
    destination: "",
    date: "",
  });

  const [originInput, setOriginInput] = useState("");
  const [destinationInput, setDestinationInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleBook = (flightId: number) => {
    navigate(`/booking/${flightId}`);
  };

  const handleShiftDate = async (days: number) => {
    const currentDate = appliedDisplay.date || searchFilters.date;
    if (!currentDate) return;

    const newDate = shiftDate(currentDate, days);
    const updatedFilters: FlightSearchParams = {
      ...searchFilters,
      date: newDate,
    };

    setSearchFilters(updatedFilters);

    const displayData = {
      origin: appliedDisplay.origin,
      destination: appliedDisplay.destination,
      date: newDate,
    };

    const cleanFilters: CleanFilters = Object.fromEntries(
      Object.entries(updatedFilters).filter(([, value]) => value !== ""),
    );

    await handleSearch(cleanFilters, displayData);

    const params = new URLSearchParams(cleanFilters).toString();
    navigate(`/flights?${params}`);
  };

  const loadOrigins = async () => {
    try {
      const data = await getAvailableOrigins();
      setOrigins(data);
    } catch (error) {
      console.error(error);
    }
  };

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

  const handleSearch = async (
    customFilters: CleanFilters,
    displayData?: {
      origin: string;
      destination: string;
      date: string;
    },
  ) => {
    try {
      setLoading(true);
      setError(null);

      const cleanFilters: CleanFilters = Object.fromEntries(
        Object.entries(customFilters).filter(([, value]) => value !== ""),
      );

      const data = await searchFlights(cleanFilters);
      setFlights(data);

      if (displayData) {
        setAppliedDisplay(displayData);
      }

      setHasSearched(true);
    } catch {
      setError("Error buscando vuelos");
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrigins();
  }, []);

  // react-doctor-disable-next-line no-set-state-after-await-in-effect – guarded by `if (ignore) return;` at the top of the .then() callback
  useEffect(() => {
    let ignore = false;

    if (origins.length === 0) {
      return;
    }

    const origin = searchParams.get("origin") || "";
    const destination = searchParams.get("destination") || "";
    const date = searchParams.get("date") || "";
    const initialFilters: FlightSearchParams = {
      origin,
      destination,
      date,
      status: "",
    };

    setSearchFilters(initialFilters);

    if (!origin || !destination || !date) {
      setLoading(false);
      setHasSearched(false);
      return;
    }

    const originAirport = origins.find(
      (airport) => airport.iataCode === origin,
    );

    if (!originAirport) {
      return;
    }

    const formattedOrigin = formatAirportLabel(originAirport);
    setOriginInput(formattedOrigin);

    loadDestinations(origin).then((loadedDestinations) => {
      if (ignore) return;

      const destinationAirport = loadedDestinations.find(
        (airport) => airport.iataCode === destination,
      );

      if (!destinationAirport) {
        return;
      }

      const formattedDestination = formatAirportLabel(destinationAirport);
      setDestinationInput(formattedDestination);

      handleSearch(initialFilters, {
        origin: formattedOrigin,
        destination: formattedDestination,
        date,
      });
    });

    return () => {
      ignore = true;
    };
  }, [searchParams, origins]);

  return (
    <div className="flex-1 w-full bg-canvas px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-5xl mx-auto">
        <div className="w-full sticky top-16 z-20 mb-8 pt-2 bg-canvas">
          <SearchBar
            filters={searchFilters}
            origins={origins}
            destinations={destinations}
            originInput={originInput}
            destinationInput={destinationInput}
            setOriginInput={setOriginInput}
            setDestinationInput={setDestinationInput}
            onChange={setSearchFilters}
            loadDestinations={loadDestinations}
            onSearch={async () => {
              const displayData = {
                origin: originInput,
                destination: destinationInput,
                date: searchFilters.date,
              };

              setAppliedDisplay(displayData);

              const cleanFilters: CleanFilters = Object.fromEntries(
                Object.entries(searchFilters).filter(([, value]) => value !== ""),
              );

              await handleSearch(cleanFilters, displayData);

              const params = new URLSearchParams(cleanFilters).toString();
              navigate(`/flights?${params}`);
            }}
          />
        </div>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-ink">
              {appliedDisplay.origin && appliedDisplay.destination
                ? `Vuelos disponibles`
                : "Buscar vuelos"}
            </h1>
            {appliedDisplay.origin && appliedDisplay.destination && (
              <p className="text-sm text-ink-secondary mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-ink">
                  {appliedDisplay.origin}
                </span>
                <span className="text-ink-muted">→</span>
                <span className="font-medium text-ink">
                  {appliedDisplay.destination}
                </span>
                {appliedDisplay.date && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span className="font-mono text-xs sm:text-sm tabular-nums text-ink-secondary">
                      {appliedDisplay.date}
                    </span>
                  </>
                )}
              </p>
            )}
          </div>

          {hasSearched && appliedDisplay.date && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleShiftDate(-1)}
                className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-10 px-3.5 rounded-lg text-sm font-medium bg-surface border border-slate-200 text-ink hover:bg-surface-raised transition-colors cursor-pointer"
                aria-label="Día anterior"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                Día anterior
              </button>
              <button
                type="button"
                onClick={() => handleShiftDate(1)}
                className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-10 px-3.5 rounded-lg text-sm font-medium bg-surface border border-slate-200 text-ink hover:bg-surface-raised transition-colors cursor-pointer"
                aria-label="Día siguiente"
              >
                Día siguiente
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>

        {loading && <LoadingScreen />}

        {error && <ErrorScreen messageTitle="Error" message={error} />}

        {!loading && !error && !hasSearched && (
          <div className="w-full rounded-2xl border border-slate-200 bg-surface text-center px-6 py-14">
            <p className="text-ink-secondary text-base">
              Realiza una búsqueda para ver los vuelos disponibles
            </p>
          </div>
        )}

        {!loading && !error && hasSearched && flights.length === 0 && (
          <ErrorScreen
            messageTitle="No se encontraron vuelos con los criterios seleccionados"
            message="Intenta ajustar el origen, destino o fecha de búsqueda"
          />
        )}

        <div className="w-full flex flex-col gap-4">
          {flights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} onBook={handleBook} />
          ))}
        </div>
      </div>
    </div>
  );
};
