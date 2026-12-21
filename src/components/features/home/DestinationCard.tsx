interface Props {
  city: string;
  code?: string;
  image: string;
}

export const DestinationCard = ({ city, code, image }: Props) => {
  return (
    <article className="relative rounded-2xl overflow-hidden border border-slate-200/80 aspect-[4/3] sm:aspect-[5/4] bg-navy">
      <img
        src={image}
        alt={city}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/15 to-transparent" />

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
        <h3 className="text-lg font-semibold leading-tight">{city}</h3>
        {code && (
          <span className="font-mono text-xs font-medium bg-navy-deep/70 border border-white/20 px-2 py-1 rounded text-slate-100">
            {code}
          </span>
        )}
      </div>
    </article>
  );
};
