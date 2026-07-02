import { Icons } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative hero-bg min-h-[640px] flex items-center justify-center text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/50 to-slate-900/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm mb-8 animate-fadeIn">
          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
          Dakshina Kannada District, Karnataka
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-[1.05] tracking-tight animate-fadeIn">
          Welcome to<br />
          <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">
            Puttur
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-stone-200/90 max-w-3xl mx-auto mb-10 leading-relaxed animate-fadeIn" style={{ animationDelay: "0.2s" }}>
          A serene temple town nestled in the Western Ghats — rich in heritage, famous for its ancient temples, lush plantations, healing hot springs and authentic Mangalorean cuisine.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fadeIn" style={{ animationDelay: "0.4s" }}>
          <a
            href="#explore"
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg shadow-lg shadow-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/40"
          >
            Explore Puttur
            <Icons.ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-lg transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Trust strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-stone-300 animate-fadeIn" style={{ animationDelay: "0.6s" }}>
          <div className="flex items-center gap-2">
            <Icons.MapPin className="w-4 h-4 text-amber-400" />
            <span>52 km from Mangaluru</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-stone-500 hidden sm:block"></div>
          <div className="flex items-center gap-2">
            <Icons.Sparkles className="w-4 h-4 text-amber-400" />
            <span>12th Century Temples</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-stone-500 hidden sm:block"></div>
          <div className="flex items-center gap-2">
            <Icons.Waves className="w-4 h-4 text-amber-400" />
            <span>Hot Springs</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
