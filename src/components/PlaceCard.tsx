import type { Place } from "../data/putturData";
import { Icons, categoryIcons } from "./icons";

type Props = {
  place: Place;
  onClick: () => void;
};

const categoryBorderColors: Record<string, string> = {
  hotel: "hover:border-blue-300",
  restaurant: "hover:border-orange-300",
  temple: "hover:border-amber-300",
  tourist: "hover:border-emerald-300",
  hospital: "hover:border-red-300",
  education: "hover:border-violet-300",
  shopping: "hover:border-pink-300",
  transport: "hover:border-sky-300",
  bank: "hover:border-teal-300",
};

const categoryAccent: Record<string, { text: string; bg: string }> = {
  hotel: { text: "text-blue-700", bg: "bg-blue-50" },
  restaurant: { text: "text-orange-700", bg: "bg-orange-50" },
  temple: { text: "text-amber-700", bg: "bg-amber-50" },
  tourist: { text: "text-emerald-700", bg: "bg-emerald-50" },
  hospital: { text: "text-red-700", bg: "bg-red-50" },
  education: { text: "text-violet-700", bg: "bg-violet-50" },
  shopping: { text: "text-pink-700", bg: "bg-pink-50" },
  transport: { text: "text-sky-700", bg: "bg-sky-50" },
  bank: { text: "text-teal-700", bg: "bg-teal-50" },
};

export default function PlaceCard({ place, onClick }: Props) {
  const accent = categoryAccent[place.category] || { text: "text-slate-700", bg: "bg-slate-50" };
  const CatIcon = categoryIcons[place.category] || categoryIcons.all;
  const borderHover = categoryBorderColors[place.category] || "hover:border-amber-300";

  return (
    <article
      onClick={onClick}
      className={`group bg-white rounded-xl overflow-hidden border border-stone-200 ${borderHover} transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 cursor-pointer`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-stone-100">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Category badge */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-md text-[11px] font-semibold text-slate-800 shadow-sm">
          <CatIcon className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span className="capitalize">{place.category}</span>
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-md text-[11px] font-bold text-amber-800 shadow-sm">
          <Icons.Star className="w-3 h-3 fill-amber-500 text-amber-500" />
          <span>{place.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-base text-slate-900 mb-1.5 line-clamp-1 group-hover:text-amber-700 transition tracking-tight">
          {place.name}
        </h3>

        <p className="text-sm text-slate-500 mb-3 line-clamp-2 leading-relaxed">
          {place.description}
        </p>

        {/* Address */}
        <div className="flex items-start gap-1.5 text-xs text-slate-500 mb-3">
          <Icons.MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
          <span className="line-clamp-1">{place.address}</span>
        </div>

        {/* Highlights */}
        {place.highlights && place.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {place.highlights.slice(0, 3).map((h, i) => (
              <span key={i} className={`inline-flex items-center text-[10px] px-2 py-0.5 ${accent.bg} ${accent.text} rounded-md font-semibold`}>
                {h}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <span className="text-[11px] text-slate-500 inline-flex items-center gap-1.5">
            <Icons.Clock className="w-3 h-3" />
            <span className="line-clamp-1">{place.hours || "Hours available"}</span>
          </span>
          <span className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
            View
            <Icons.ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
