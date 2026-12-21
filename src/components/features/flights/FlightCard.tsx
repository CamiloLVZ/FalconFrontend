import { Plane } from "lucide-react";
import type { Flight } from "../../../types/flight.ts";
import { formatDuration, getArrivalTime } from "../../../utils/date-times.ts";

interface Props {
  flight: Flight;
  onBook?: (flightId: number) => void;
}

export const FlightCard = ({ flight, onBook }: Props) => {
  const departureTime = flight.localDepartureDateTime.slice(11, 16);
  const arrivalTime = getArrivalTime(
    flight.localDepartureDateTime,
    flight.durationMinutes,
  );

  const handleBook = () => {
    onBook?.(flight.id);
  };

  return (
    <article
      className="bg-surface rounded-2xl p-5 sm:p-6 border border-slate-200 hover:border-slate-300 transition-colors"
      data-testid="flight-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        {/* Route signature */}
        <div className="flex-1 flex items-center justify-between gap-3 sm:gap-6 min-w-0">
          {/* Departure */}
          <div className="text-left min-w-[64px] shrink-0">
            <p className="text-xl sm:text-2xl font-semibold text-ink tabular-nums leading-none">
              {departureTime}
            </p>
            <p className="mt-1.5 font-mono text-sm font-medium text-ink-secondary">
              {flight.origin}
            </p>
          </div>

          {/* Signature horizontal route line */}
          <div className="flex-1 min-w-[96px] text-center">
            <p className="font-mono text-xs text-ink-muted tabular-nums mb-1.5">
              {formatDuration(flight.durationMinutes)}
            </p>

            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-navy shrink-0" />
              <div className="h-px bg-slate-300 flex-1" />
              <Plane
                className="w-4 h-4 text-ink-secondary shrink-0"
                strokeWidth={1.5}
              />
              <div className="h-px bg-slate-300 flex-1" />
              <span className="w-1.5 h-1.5 rounded-full border border-navy bg-surface shrink-0" />
            </div>

            <p className="text-xs text-ink-muted mt-1.5">Directo</p>
          </div>

          {/* Arrival */}
          <div className="text-right min-w-[64px] shrink-0">
            <p className="text-xl sm:text-2xl font-semibold text-ink tabular-nums leading-none">
              {arrivalTime}
            </p>
            <p className="mt-1.5 font-mono text-sm font-medium text-ink-secondary">
              {flight.destination}
            </p>
          </div>
        </div>

        {/* Action */}
        <div className="pt-4 border-t border-slate-100 sm:pt-0 sm:border-t-0 sm:border-l sm:border-slate-200 sm:pl-6 flex justify-end shrink-0">
          <button
            type="button"
            data-testid="flight-card-book-button"
            onClick={handleBook}
            className="w-full sm:w-auto min-h-11 px-6 bg-accent text-navy rounded-lg font-medium text-sm hover:bg-accent-hover active:scale-[0.98] transition-colors cursor-pointer"
          >
            Reservar
          </button>
        </div>
      </div>
    </article>
  );
};
