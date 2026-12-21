import { AlertCircle } from "lucide-react";

interface ErrorScreenProps {
  messageTitle?: string;
  message?: string;
}

export const ErrorScreen = ({
  messageTitle = "Error",
  message = "No hay resultados",
}: ErrorScreenProps) => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[40vh] gap-4 px-6 py-12 text-center"
      data-testid="error-screen"
    >
      <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-negative">
        <AlertCircle className="w-6 h-6" strokeWidth={1.5} />
      </div>

      <div className="max-w-md space-y-1.5">
        <h2 className="text-lg font-semibold text-ink">{messageTitle}</h2>
        <p className="text-sm text-ink-secondary leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
