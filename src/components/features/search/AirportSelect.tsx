import { useEffect, useRef, useState, type ReactNode } from "react";
import type { AirportSearchOption } from "../../../types/airportSearch.ts";

interface Props {
  options: AirportSearchOption[];
  value: string;
  placeholder: string;
  icon: ReactNode;
  disabled?: boolean;
  onSelect: (airport: AirportSearchOption) => void;
  onInputChange: (value: string) => void;
}

export const AirportSelect = ({
  options,
  value,
  placeholder,
  icon,
  disabled = false,
  onSelect,
  onInputChange,
}: Props) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredOptions = options.filter(
    (opt) =>
      opt.city.toLowerCase().includes(value.toLowerCase()) ||
      opt.iataCode.toLowerCase().includes(value.toLowerCase()) ||
      opt.name.toLowerCase().includes(value.toLowerCase()),
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative flex items-center gap-2.5 px-3 min-h-12 w-full"
    >
      <span className="shrink-0 text-ink-muted flex items-center justify-center">
        {icon}
      </span>

      <input
        type="text"
        data-testid={
          placeholder === "Origen"
            ? "search-bar-origin-input"
            : "search-bar-destination-input"
        }
        placeholder={placeholder}
        className="w-full min-h-11 bg-transparent border-0 text-sm sm:text-[15px] font-medium text-ink placeholder:text-ink-muted placeholder:font-normal focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        value={value}
        disabled={disabled}
        onChange={(e) => onInputChange(e.target.value)}
        onFocus={() => {
          if (!disabled) {
            setShowDropdown(true);
          }
        }}
      />

      {showDropdown && (
        <div className="absolute top-full left-0 mt-2 w-full min-w-[240px] bg-surface border border-slate-200 rounded-xl shadow-[0_8px_24px_rgba(11,28,44,0.12)] z-50 max-h-60 overflow-y-auto text-left">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((airport) => (
              <button
                key={airport.iataCode}
                data-testid={`airport-option-${airport.iataCode}`}
                type="button"
                onClick={() => {
                  onSelect(airport);
                  setShowDropdown(false);
                }}
                className="w-full min-h-11 text-left px-4 py-2.5 hover:bg-surface-raised transition-colors cursor-pointer flex items-center justify-between gap-3 border-b border-slate-100 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">
                    {airport.city}
                  </p>
                  <p className="text-xs text-ink-muted truncate">
                    {airport.name}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-ink-secondary bg-surface-raised px-2 py-1 rounded shrink-0">
                  {airport.iataCode}
                </span>
              </button>
            ))
          ) : (
            <p className="text-sm text-ink-muted text-center px-4 py-4">
              Sin resultados
            </p>
          )}
        </div>
      )}
    </div>
  );
};
