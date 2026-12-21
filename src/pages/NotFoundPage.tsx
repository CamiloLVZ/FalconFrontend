import { Link } from "react-router-dom";

export const NotFoundPage = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-canvas">
      <p className="font-mono text-sm font-medium text-ink-muted mb-2">
        Error 404
      </p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ink mb-3">
        Página no encontrada
      </h1>

      <p className="text-sm sm:text-base text-ink-secondary max-w-md mb-8">
        La dirección que buscas no existe o fue movida
      </p>

      <Link
        to="/"
        className="inline-flex items-center justify-center min-h-11 px-6 rounded-lg bg-accent text-navy text-sm font-medium hover:bg-accent-hover transition-colors"
      >
        Volver al inicio
      </Link>
    </div>
  );
};
