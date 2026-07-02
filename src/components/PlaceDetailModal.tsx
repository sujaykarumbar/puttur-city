import { useEffect, useState } from "react";
import type { Place } from "../data/putturData";
import { getCoordinates } from "../data/locations";
import { Icons, categoryIcons } from "./icons";
import MapView from "./MapView";

type Props = {
  place: Place;
  onClose: () => void;
};

export default function PlaceDetailModal({ place, onClose }: Props) {
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    const timer = setTimeout(() => setShowMap(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const coords = getCoordinates(place.mapQuery);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.mapQuery)}`;
  const CatIcon = categoryIcons[place.category] || categoryIcons.all;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm animate-fadeIn" />

      {/* Modal */}
      <div
        className="relative w-full sm:max-w-6xl sm:max-h-[92vh] bg-white rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh] animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Image */}
        <div className="relative h-56 sm:h-72 flex-shrink-0 bg-stone-100">
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white hover:bg-stone-50 rounded-lg flex items-center justify-center shadow-xl transition hover:scale-105 z-10"
            aria-label="Close"
          >
            <Icons.X className="w-5 h-5 text-slate-700" strokeWidth={2.5} />
          </button>

          {/* Top-left badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-md text-xs font-bold text-slate-800 shadow-lg capitalize">
              <CatIcon className="w-3.5 h-3.5" strokeWidth={2.2} />
              {place.category}
            </div>
            <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-500 text-white rounded-md text-xs font-bold shadow-lg">
              <Icons.Star className="w-3.5 h-3.5 fill-white" />
              {place.rating}
            </div>
          </div>

          {/* Title */}
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{place.name}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid lg:grid-cols-5 min-h-0">

            {/* Left: Details */}
            <div className="lg:col-span-2 p-5 sm:p-6 border-r border-stone-100">

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{place.description}</p>

              {/* Info Cards */}
              <div className="space-y-2.5 mb-5">
                {/* Address */}
                <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg border border-stone-100">
                  <div className="w-8 h-8 bg-amber-50 rounded-md flex items-center justify-center flex-shrink-0 border border-amber-100">
                    <Icons.MapPin className="w-4 h-4 text-amber-700" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Address</div>
                    <p className="text-sm text-slate-800 font-medium leading-snug">{place.address}</p>
                  </div>
                </div>

                {/* Phone */}
                {place.phone && (
                  <a href={`tel:${place.phone}`} className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg border border-stone-100 hover:bg-emerald-50 hover:border-emerald-200 transition group">
                    <div className="w-8 h-8 bg-emerald-50 rounded-md flex items-center justify-center flex-shrink-0 border border-emerald-100">
                      <Icons.Phone className="w-4 h-4 text-emerald-700" strokeWidth={2.2} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Contact</div>
                      <p className="text-sm text-emerald-700 font-semibold">{place.phone}</p>
                    </div>
                    <Icons.ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition" />
                  </a>
                )}

                {/* Hours */}
                {place.hours && (
                  <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <div className="w-8 h-8 bg-sky-50 rounded-md flex items-center justify-center flex-shrink-0 border border-sky-100">
                      <Icons.Clock className="w-4 h-4 text-sky-700" strokeWidth={2.2} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Hours</div>
                      <p className="text-sm text-slate-800 font-medium">{place.hours}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Highlights */}
              {place.highlights && place.highlights.length > 0 && (
                <div className="mb-5">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Highlights</div>
                  <div className="flex flex-wrap gap-1.5">
                    {place.highlights.map((h, i) => (
                      <span key={i} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-stone-100 text-slate-700 rounded-md font-medium">
                        <Icons.Tag className="w-3 h-3" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2">
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition shadow-md text-sm"
                >
                  <Icons.ExternalLink className="w-4 h-4" />
                  Open in Google Maps
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-slate-300 text-slate-700 hover:bg-stone-50 hover:border-slate-400 font-semibold rounded-lg transition text-sm"
                  >
                    <Icons.Navigation className="w-4 h-4" />
                    Directions
                  </a>
                  {place.phone && (
                    <a
                      href={`tel:${place.phone}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition text-sm"
                    >
                      <Icons.PhoneCall className="w-4 h-4" />
                      Call Now
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Map */}
            <div className="lg:col-span-3 bg-stone-100 min-h-[320px] sm:min-h-0 relative">
              {showMap ? (
                <MapView
                  lat={coords.lat}
                  lng={coords.lng}
                  name={place.name}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center min-h-[320px]">
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <Icons.MapPin className="w-8 h-8 animate-pulse" />
                    <span className="text-sm">Loading map...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
