import { Icons } from "./icons";

export default function MapSection() {
  return (
    <section id="map" className="py-20 sm:py-24 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-900 text-white rounded-full text-xs font-semibold mb-4 tracking-wide uppercase">
            <Icons.MapIcon className="w-3.5 h-3.5" />
            Find Us
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            Puttur on the Map
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Located in Dakshina Kannada district, 52 km from Mangaluru on the Mangaluru–Mysuru highway (NH-275).
          </p>
        </div>

        <div className="bg-white rounded-xl overflow-hidden border border-stone-200 shadow-sm">
          <iframe
            title="Puttur City Map"
            src="https://maps.google.com/maps?q=Puttur+Dakshina+Kannada+Karnataka&t=&z=12&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="500"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          ></iframe>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Puttur+Dakshina+Kannada+Karnataka"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-xl p-5 border border-stone-200 hover:border-amber-300 hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-3 border border-blue-100">
              <Icons.Navigation className="w-5 h-5 text-blue-700" strokeWidth={2.2} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition">By Road</h3>
            <p className="text-xs text-slate-500 mt-1">NH-275, 52 km from Mangaluru</p>
          </a>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Kabaka+Puttur+Railway+Station+KBPR"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-xl p-5 border border-stone-200 hover:border-amber-300 hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center mb-3 border border-emerald-100">
              <Icons.Bus className="w-5 h-5 text-emerald-700" strokeWidth={2.2} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition">By Rail</h3>
            <p className="text-xs text-slate-500 mt-1">Station: KBPR, Mangaluru–Subrahmanya line</p>
          </a>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Mangalore+International+Airport+IXE"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-xl p-5 border border-stone-200 hover:border-amber-300 hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center mb-3 border border-violet-100">
              <Icons.MapPin className="w-5 h-5 text-violet-700" strokeWidth={2.2} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition">By Air</h3>
            <p className="text-xs text-slate-500 mt-1">Mangaluru Intl. Airport, 55 km away</p>
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Puttur+KSRTC+Bus+Stand"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-xl p-5 border border-stone-200 hover:border-amber-300 hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center mb-3 border border-amber-100">
              <Icons.Bus className="w-5 h-5 text-amber-700" strokeWidth={2.2} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition">By Bus</h3>
            <p className="text-xs text-slate-500 mt-1">KSRTC & private buses available 24/7</p>
          </a>
        </div>
      </div>
    </section>
  );
}
