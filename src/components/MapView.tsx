import { useEffect, useRef } from "react";
import { Icons } from "./icons";

type Props = {
  lat: number;
  lng: number;
  name: string;
};

export default function MapView({ lat, lng, name }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const loadMap = async () => {
      const L = await import("leaflet");

      const map = L.map(containerRef.current!, {
        center: [lat, lng],
        zoom: 14,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      // Custom marker icon
      const icon = L.divIcon({
        className: "custom-marker",
        html: `
          <div style="
            position: relative;
            width: 32px;
            height: 40px;
          ">
            <div style="
              position: absolute;
              bottom: 0;
              left: 50%;
              transform: translateX(-50%);
              width: 0;
              height: 0;
              border-left: 16px solid transparent;
              border-right: 16px solid transparent;
              border-top: 18px solid #d97706;
            "></div>
            <div style="
              position: absolute;
              top: 0;
              left: 50%;
              transform: translateX(-50%);
              width: 32px;
              height: 32px;
              background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
              border-radius: 50%;
              border: 3px solid white;
              box-shadow: 0 4px 12px rgba(234, 88, 12, 0.4);
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        popupAnchor: [0, -36],
      });

      L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:180px;text-align:center;font-family:Inter,sans-serif;">
            <strong style="font-size:13px;color:#0f172a;display:block;margin-bottom:2px;">${name}</strong>
            <span style="font-size:11px;color:#64748b;display:block;">Puttur, Dakshina Kannada</span>
          </div>`,
          { closeButton: false, className: "custom-popup" }
        )
        .openPopup();

      mapRef.current = map;

      map.zoomControl.setPosition("bottomright");
    };

    loadMap();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [lat, lng, name]);

  return (
    <div className="w-full h-full min-h-[320px] relative">
      <div ref={containerRef} className="w-full h-full min-h-[320px]" />

      {/* Map overlay info */}
      <div className="absolute top-3 left-3 z-[1000] bg-white rounded-lg shadow-lg px-3 py-2 max-w-[260px]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-amber-500 to-orange-600 rounded-md flex items-center justify-center flex-shrink-0">
            <Icons.MapPin className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-800 line-clamp-1">{name}</div>
            <div className="text-[10px] text-slate-500 font-mono">
              {lat.toFixed(4)}°N · {lng.toFixed(4)}°E
            </div>
          </div>
        </div>
      </div>

      {/* Open in Maps link */}
      <div className="absolute bottom-12 right-3 z-[1000]">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-white rounded-lg shadow-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          <Icons.ExternalLink className="w-3.5 h-3.5" />
          Google Maps
        </a>
      </div>
    </div>
  );
}
