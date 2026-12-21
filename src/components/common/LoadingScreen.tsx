import imgLogo from "../../assets/logo/logo.png";

export const LoadingScreen = () => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[45vh] gap-4 px-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-slate-200 border-t-navy animate-spin" />
        <img
          src={imgLogo}
          alt="Falcon Airlines"
          className="w-9 h-9 rounded-lg object-cover"
          data-testid="wake-up-image"
        />
      </div>

      <p className="text-sm font-medium text-ink-secondary">Cargando</p>
    </div>
  );
};
