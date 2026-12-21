import type React from "react";
import { PlaneLanding, PlaneTakeoff } from "lucide-react";
import type { FlightSearchParams } from "../../../types/flight.ts";
import type { AirportSearchOption } from "../../../types/airportSearch.ts";
import { AirportSelect } from "./AirportSelect.tsx";

interface Props {
  filters: FlightSearchParams;
  origins: AirportSearchOption[];
  destinations: AirportSearchOption[];
  originInput: string;
  destinationInput: string;
  setOriginInput: React.Dispatch<React.SetStateAction<string>>;
  setDestinationInput: React.Dispatch<React.SetStateAction<string>>;
  onChange: (filters: FlightSearchParams) => void;
  loadDestinations: (originCode: string) => Promise<AirportSearchOption[]>;
  onSearch: () => void;
}

const todayLocal = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const SearchBar = ({
  filters,
  origins,
  destinations,
  originInput,
  destinationInput,
  setOriginInput,
  setDestinationInput,
  onChange,
  loadDestinations,
  onSearch,
}: Props) => {
  const isSearchDisabled =
    !filters.origin.trim() || !filters.destination.trim() || !filters.date;

  return (
    <div className="bg-surface rounded-2xl border border-slate-200/80 shadow-[0_12px_32px_rgba(11,28,44,0.14)] p-3 sm:p-4 flex flex-col lg:flex-row gap-3 items-stretch text-left">
      <div className="flex flex-col sm:flex-row rounded-xl border border-slate-200 bg-canvas/60 w-full lg:flex-[1.8]">
        <div className="flex-1 min-w-0">
          <AirportSelect
            options={origins}
            value={originInput}
            placeholder="Origen"
            icon={<PlaneTakeoff className="w-[18px] h-[18px]" strokeWidth={1.5} />}
            onInputChange={setOriginInput}
            onSelect={async (airport) => {
              setOriginInput(`${airport.city} (${airport.iataCode})`);
              setDestinationInput("");
              onChange({
                ...filters,
                origin: airport.iataCode,
                destination: "",
              });
              await loadDestinations(airport.iataCode);
            }}
          />
        </div>

        <div className="flex-1 min-w-0 border-t sm:border-t-0 sm:border-l border-slate-200">
          <AirportSelect
            options={destinations}
            value={destinationInput}
            placeholder="Destino"
            icon={<PlaneLanding className="w-[18px] h-[18px]" strokeWidth={1.5} />}
            disabled={!filters.origin}
            onInputChange={setDestinationInput}
            onSelect={(airport) => {
              setDestinationInput(`${airport.city} (${airport.iataCode})`);
              onChange({
                ...filters,
                destination: airport.iataCode,
              });
            }}
          />
        </div>
      </div>

      <div className="w-full lg:w-48 shrink-0">
        <input
          type="date"
          aria-label="Fecha"
          data-testid="search-bar-date-input"
          min={todayLocal()}
          onClick={(e) => {
            if (typeof e.currentTarget.showPicker === "function") {
              e.currentTarget.showPicker();
            }
          }}
          className="w-full min-h-12 px-3.5 rounded-xl border border-slate-200 bg-canvas/60 text-sm sm:text-[15px] font-medium text-ink cursor-pointer tabular-nums focus:outline-none focus:border-navy"
          value={filters.date}
          onChange={(e) =>
            onChange({
              ...filters,
              date: e.target.value,
            })
          }
        />
      </div>

      <button
        type="button"
        data-testid="search-bar-button"
        onClick={onSearch}
        disabled={isSearchDisabled}
        className={`min-h-12 px-6 rounded-xl text-sm sm:text-[15px] font-medium transition-colors w-full lg:w-auto shrink-0 ${
          isSearchDisabled
            ? "bg-surface-raised text-ink-muted cursor-not-allowed"
            : "bg-accent text-navy hover:bg-accent-hover cursor-pointer active:scale-[0.98]"
        }`}
      >
        Buscar
      </button>
    </div>
  );
};
