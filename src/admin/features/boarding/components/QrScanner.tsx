import { useCallback, useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { ScanLine } from "lucide-react";

interface QrScannerProps {
  onScan: (token: string) => void;
  onError?: (error: string) => void;
}

const QR_ELEMENT_ID = "admin-qr-reader";

export const QrScanner = ({ onScan, onError }: QrScannerProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const html5QrRef = useRef<Html5Qrcode | null>(null);
  const scanningHandledRef = useRef(false);

  const extractToken = useCallback((url: string): string | null => {
    try {
      const u = new URL(url);
      const parts = u.pathname.split("/").filter(Boolean);
      const last = parts[parts.length - 1];
      if (/^[0-9a-f-]{36}$/i.test(last)) return last;
      return u.searchParams.get("token") || last;
    } catch {
      if (/^[0-9a-f-]{36}$/i.test(url)) return url;
      return null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (html5QrRef.current) {
        try {
          html5QrRef.current.stop().catch(() => {});
        } catch {
          // element already removed from DOM
        }
      }
    };
  }, []);

  const startScanner = async () => {
    try {
      setErrorMsg(null);
      scanningHandledRef.current = false;
      const html5Qr = new Html5Qrcode(QR_ELEMENT_ID);
      html5QrRef.current = html5Qr;

      await html5Qr.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        async (decodedText) => {
          if (scanningHandledRef.current) return;
          const token = extractToken(decodedText);
          if (!token) return;
          scanningHandledRef.current = true;
          try {
            await html5Qr.stop();
            html5QrRef.current = null;
          } catch {
            // scanner already stopped
          }
          setIsScanning(false);
          onScan(token);
        },
        () => {},
      );
      setIsScanning(true);
    } catch {
      const msg = "No se pudo acceder a la cámara. Verifica los permisos.";
      setErrorMsg(msg);
      onError?.(msg);
    }
  };

  const stopScanner = async () => {
    if (html5QrRef.current) {
      try {
        await html5QrRef.current.stop();
      } catch {
        // scanner stopped
      }
    }
    setIsScanning(false);
  };

  return (
    <div className="space-y-4">
      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm">
          {errorMsg}
        </div>
      )}

      <div className="relative mx-auto max-w-[400px] rounded-xl overflow-hidden border border-dashed border-slate-300 bg-canvas">
        <div
          id={QR_ELEMENT_ID}
          className="w-full"
          style={{ minHeight: isScanning ? 300 : 180 }}
        />

        {!isScanning && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-muted px-4 text-center">
            <ScanLine className="w-8 h-8" strokeWidth={1.5} />
            <p className="text-sm text-ink-secondary">
              Cámara en reposo
            </p>
            <p className="text-xs text-ink-muted">
              Pulsa el botón para iniciar el lector QR
            </p>
          </div>
        )}
      </div>

      <div className="flex justify-center gap-3">
        {!isScanning ? (
          <button
            type="button"
            onClick={startScanner}
            className="min-h-11 px-6 bg-navy hover:bg-navy-raised text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Escanear QR
          </button>
        ) : (
          <button
            type="button"
            onClick={stopScanner}
            className="min-h-11 px-6 bg-negative hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Detener cámara
          </button>
        )}
      </div>
    </div>
  );
};
