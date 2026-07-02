import { Icons } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Icons.MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-bold text-xl text-white tracking-tight">Puttur City</div>
                <div className="text-xs text-stone-400">Dakshina Kannada, Karnataka</div>
              </div>
            </div>
            <p className="text-stone-400 leading-relaxed max-w-md text-sm">
              Your complete guide to Puttur Taluk — a heritage town in the Western Ghats. Discover hotels, temples, restaurants, hospitals, tourist spots, transport, banks and more.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-stone-400 hover:text-amber-400 transition">Home</a></li>
              <li><a href="#about" className="text-stone-400 hover:text-amber-400 transition">About Puttur</a></li>
              <li><a href="#explore" className="text-stone-400 hover:text-amber-400 transition">Explore</a></li>
              <li><a href="#food" className="text-stone-400 hover:text-amber-400 transition">Local Food</a></li>
              <li><a href="#festivals" className="text-stone-400 hover:text-amber-400 transition">Festivals</a></li>
              <li><a href="#map" className="text-stone-400 hover:text-amber-400 transition">Map</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li className="flex items-start gap-2">
                <Icons.MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-500" />
                <span>Puttur, Dakshina Kannada, Karnataka - 574201</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Phone className="w-4 h-4 flex-shrink-0 text-amber-500" />
                <span>STD Code: 08251</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Landmark className="w-4 h-4 flex-shrink-0 text-amber-500" />
                <span>Taluk Headquarters</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-stone-500">
          <p>© {new Date().getFullYear()} Puttur City Guide. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <Icons.Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            Made for Puttur, the City of Pearls
          </p>
        </div>
      </div>
    </footer>
  );
}
