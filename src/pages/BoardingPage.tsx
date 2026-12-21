import { useState } from "react";
import axios from "axios";
import { AlertTriangle, Plane } from "lucide-react";
import {
  validateBoardingPass,
  boardPassengerViaQr,
} from "../admin/features/boarding/services/boardingService";
import { QrScanner } from "../admin/features/boarding/components/QrScanner";
import type { BoardingPassValidationResponse } from "../admin/features/boarding/types/boardingTypes";
import type { ApiErrorResponse } from "../types/ApiError";

type View = "scan" | "result";

const statusLabel: Record<string, string> = {
  ISSUED: "Activo",
  BOARDED: "Abordó",
  EXPIRED: "Expirado",
};

const statusColor: Record<string, string> = {
  ISSUED: "bg-green-50 text-green-700 border-green-200",
  BOARDED: "bg-slate-100 text-navy border-slate-300",
  EXPIRED: "bg-red-50 text-red-700 border-red-200",
};

const getApiErrorMessage = (unknownError: unknown, fallback: string) => {
  if (axios.isAxiosError<ApiErrorResponse>(unknownError)) {
    return unknownError.response?.data.message ?? fallback;
  }
  return "Ha ocurrido un error inesperado.";
};

export const BoardingPage = () => {
  const [view, setView] = useState<View>("scan");
  const [loading, setLoading] = useState(false);
  const [boarding, setBoarding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<BoardingPassValidationResponse | null>(null);

  const handleScan = async (token: string) => {
    try {
      setLoading(true);
      setError(null);
      setData(null);

      const result = await validateBoardingPass(token);
      setData(result);
      setView("result");
    } catch (err) {
      setError(
        getApiErrorMessage(
          err,
          "Tarjeta de embarque no encontrada. Verifica el código QR.",
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBoard = async () => {
    if (!data) return;

    try {
      setBoarding(true);
      setError(null);

      await boardPassengerViaQr(data.qrToken);
      const updated = await validateBoardingPass(data.qrToken);
      setData(updated);
    } catch (err) {
      setError(getApiErrorMessage(err, "No se pudo registrar el abordaje."));
    } finally {
      setBoarding(false);
    }
  };

  const handleNewScan = () => {
    setView("scan");
    setData(null);
    setError(null);
  };

  if (view === "result" && data) {
    return (
      <div className="flex-1 flex flex-col items-center bg-canvas px-4 py-10">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between gap-3 mb-6">
            <h1 className="text-2xl font-semibold tracking-[-0.015em] text-ink">
              Tarjeta de embarque
            </h1>
            <button
              type="button"
              onClick={handleNewScan}
              className="min-h-10 px-4 text-sm bg-surface border border-slate-200 rounded-lg hover:bg-surface-raised transition-colors cursor-pointer font-medium text-ink"
            >
              Nuevo escaneo
            </button>
          </div>

          <article className="bg-surface rounded-2xl border border-slate-200 overflow-hidden shadow-[0_8px_24px_rgba(11,28,44,0.06)]">
            <div className="bg-navy px-6 py-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold tracking-[0.14em]">
                  FALCON AIRLINES
                </p>
                <span
                  className={`text-xs px-2.5 py-1 rounded border font-medium ${statusColor[data.status] || "bg-slate-100 text-ink border-slate-200"}`}
                >
                  {statusLabel[data.status] || data.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">Pase de abordar</p>
            </div>

            <div className="px-6 py-5">
              <div className="mb-5">
                <p className="text-xs text-ink-muted">Pasajero</p>
                <p className="text-xl font-semibold text-ink mt-0.5">
                  {data.passengerName}
                </p>
                <p className="font-mono text-xs text-ink-secondary mt-1 tabular-nums">
                  ID {data.identification}
                </p>
              </div>

              {/* Signature route line */}
              <div className="border-t border-dashed border-slate-200 pt-5 mb-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="text-left">
                    <p className="font-mono text-xl font-semibold text-ink">
                      {data.origin}
                    </p>
                    <p className="text-xs text-ink-muted">Origen</p>
                  </div>

                  <div className="flex-1 text-center">
                    <p className="font-mono text-xs text-ink-muted mb-1">
                      {data.flightNumber}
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
                    <p className="text-xs text-ink-muted mt-1">Directo</p>
                  </div>

                  <div className="text-right">
                    <p className="font-mono text-xl font-semibold text-ink">
                      {data.destination}
                    </p>
                    <p className="text-xs text-ink-muted">Destino</p>
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-dashed border-slate-200 pt-5">
                <div>
                  <p className="text-xs text-ink-muted">Asiento</p>
                  <p className="font-mono text-2xl font-semibold text-navy tabular-nums mt-0.5">
                    {data.seatLabel}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    {data.seatClass === "FIRST_CLASS"
                      ? "Primera clase"
                      : "Económico"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ink-muted">Salida</p>
                  <p className="font-mono text-lg font-semibold text-ink tabular-nums mt-0.5">
                    {new Date(data.departureTime).toLocaleTimeString("es-CO", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="font-mono text-xs text-ink-secondary tabular-nums">
                    {new Date(data.departureTime).toLocaleDateString("es-CO")}
                  </p>
                </div>
              </div>
            </div>

            {data.status === "ISSUED" && (
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={handleBoard}
                  disabled={boarding}
                  className={`w-full min-h-11 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    boarding
                      ? "bg-surface-raised text-ink-muted cursor-not-allowed"
                      : "bg-positive text-white hover:bg-green-700"
                  }`}
                >
                  {boarding ? "Procesando..." : "Registrar abordaje"}
                </button>
              </div>
            )}
          </article>

          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mt-4">
              <AlertTriangle
                className="w-4 h-4 shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center bg-canvas px-4 py-10 sm:py-14">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1
            className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink"
            data-testid="boarding-title"
          >
            Abordaje
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary mt-2">
            Escanea el código QR de la tarjeta de embarque
          </p>
        </div>

        <div className="bg-surface rounded-2xl border border-slate-200 p-6">
          <QrScanner onScan={handleScan} onError={(msg) => setError(msg)} />

          {loading && (
            <div className="text-center py-4">
              <p className="text-sm text-ink-secondary">
                Validando tarjeta de embarque...
              </p>
            </div>
          )}

          {error && !loading && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mt-4">
              <AlertTriangle
                className="w-4 h-4 shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
