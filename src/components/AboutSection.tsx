import { Icons } from "./icons";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-900 text-white rounded-full text-xs font-semibold mb-4 tracking-wide uppercase">
              <Icons.Info className="w-3.5 h-3.5" />
              About Puttur
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              The City of <span className="text-amber-600">Pearls</span>
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Puttur is a serene town and taluk headquarters in the <strong className="text-slate-900">Dakshina Kannada district</strong> of Karnataka, situated on the banks of the Netravati River, surrounded by the lush Western Ghats.
              </p>
              <p>
                The name "Puttur" is believed to be derived from the Kannada word <em>"Muttu"</em> meaning <strong className="text-slate-900">pearl</strong>. Local legend says that pearls once grew in the pond of the 12th-century Mahalingeshwara Temple — and the town got its name from this sacred site.
              </p>
              <p>
                With a rich Tulu & Beary cultural heritage, Puttur is a thriving agricultural hub famous for <strong className="text-slate-900">areca nut, rubber, cashew and coconut plantations</strong>. The town is also home to the <strong className="text-slate-900">CAMPCO chocolate factory</strong>, producing some of India's finest cocoa products.
              </p>
              <p>
                It serves as the perfect base to visit <strong className="text-slate-900">Kukke Subramanya</strong>, <strong className="text-slate-900">Dharmasthala</strong>, the unique <strong className="text-slate-900">Bendru Theertha hot springs</strong> and the scenic <strong className="text-slate-900">Bandaje Arbi Falls</strong> — all within a 50 km radius.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-8">
              <div className="bg-white rounded-xl p-4 border border-stone-200">
                <div className="flex items-center gap-1.5 text-amber-700 mb-1">
                  <Icons.Navigation className="w-3.5 h-3.5" />
                </div>
                <div className="text-xl font-bold text-slate-900">52 km</div>
                <div className="text-[11px] text-slate-500 leading-tight">from Mangaluru</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-stone-200">
                <div className="flex items-center gap-1.5 text-amber-700 mb-1">
                  <Icons.MapPin className="w-3.5 h-3.5" />
                </div>
                <div className="text-xl font-bold text-slate-900">200 km</div>
                <div className="text-[11px] text-slate-500 leading-tight">from Mysuru</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-stone-200">
                <div className="flex items-center gap-1.5 text-amber-700 mb-1">
                  <Icons.MapPin className="w-3.5 h-3.5" />
                </div>
                <div className="text-xl font-bold text-slate-900">~350 km</div>
                <div className="text-[11px] text-slate-500 leading-tight">from Bengaluru</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <img
                  src="https://images.pexels.com/photos/14563423/pexels-photo-14563423.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=600"
                  alt="Temple architecture of Karnataka"
                  loading="lazy"
                  className="w-full h-48 object-cover rounded-xl border border-stone-200"
                />
                <img
                  src="https://images.pexels.com/photos/27877684/pexels-photo-27877684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600"
                  alt="Western Ghats waterfall"
                  loading="lazy"
                  className="w-full h-64 object-cover rounded-xl border border-stone-200"
                />
              </div>
              <div className="space-y-3 sm:space-y-4 pt-8">
                <img
                  src="https://images.pexels.com/photos/770635/pexels-photo-770635.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600"
                  alt="Misty mountains of Western Ghats"
                  loading="lazy"
                  className="w-full h-64 object-cover rounded-xl border border-stone-200"
                />
                <img
                  src="https://images.pexels.com/photos/28674660/pexels-photo-28674660.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=600"
                  alt="Traditional Mangalorean cuisine"
                  loading="lazy"
                  className="w-full h-48 object-cover rounded-xl border border-stone-200"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
