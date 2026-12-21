import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  title: string;
  description: string;
  action: string;
  icon?: ReactNode;
  dark?: boolean;
  to?: string;
  onClick?: () => void;
}

export const ServiceCard = ({
  title,
  description,
  action,
  icon,
  dark = false,
  to,
  onClick,
}: Props) => {
  const cardContent = (
    <div
      onClick={onClick}
      className={`rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between gap-6 border transition-colors cursor-pointer ${
        dark
          ? "bg-navy text-white border-white/10 hover:bg-navy-raised"
          : "bg-surface text-ink border-slate-200 hover:border-slate-300 hover:bg-slate-50/70"
      }`}
    >
      <div>
        {icon && (
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 ${
              dark
                ? "bg-white/10 text-accent"
                : "bg-surface-raised text-ink-secondary"
            }`}
          >
            {icon}
          </div>
        )}

        <h3 className="text-lg font-semibold mb-2">{title}</h3>

        <p
          className={`text-sm leading-relaxed max-w-md ${
            dark ? "text-slate-300" : "text-ink-secondary"
          }`}
        >
          {description}
        </p>
      </div>

      <span
        className={`text-sm font-medium inline-flex items-center gap-1.5 ${
          dark ? "text-accent" : "text-navy"
        }`}
      >
        {action}
        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
      </span>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block h-full no-underline focus-visible:rounded-2xl">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};
