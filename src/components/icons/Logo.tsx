import { useNavigate } from "react-router-dom";
import imgLogo from "../../assets/logo/logo.jpg";

interface LogoProps {
  compact?: boolean;
}

export const Logo = ({ compact = false }: LogoProps) => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer shrink-0 focus-visible:rounded-lg"
      onClick={() => navigate("/")}
      aria-label="Falcon Airlines, ir al inicio"
    >
      <img
        src={imgLogo}
        alt="Falcon Airlines"
        className="h-8 w-8 rounded-lg object-cover shrink-0"
      />
      <span
        className={`font-semibold tracking-[0.18em] text-current leading-none ${
          compact ? "text-base" : "text-lg sm:text-xl"
        }`}
      >
        FALCON
      </span>
    </button>
  );
};
