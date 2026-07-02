import { useState, useEffect } from "react";
import { Icons } from "./icons";

type Props = {
  onSearch: (q: string) => void;
  searchQuery: string;
};

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Explore", href: "#explore" },
  { label: "Food", href: "#food" },
  { label: "Festivals", href: "#festivals" },
  { label: "Map", href: "#map" },
];

export default function Header({ onSearch, searchQuery }: Props) {
  const [open, setOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-stone-200"
          : "bg-white/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Icons.MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-bold text-base text-slate-900 leading-tight tracking-tight">Puttur City</div>
              <div className="text-[10px] text-slate-500 leading-tight font-medium">Dakshina Kannada</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-amber-700 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Search desktop */}
          <div className="hidden md:flex items-center gap-2 bg-stone-100 hover:bg-stone-200 focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-500/30 rounded-lg px-3.5 py-2 w-64 transition-all">
            <Icons.Search className="w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search places, food, hotels..."
              className="bg-transparent flex-1 outline-none text-sm text-slate-700 placeholder-slate-400"
            />
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              onClick={() => setMobileSearch((s) => !s)}
              className="p-2 rounded-md text-slate-700 hover:bg-stone-100 transition"
              aria-label="Toggle search"
            >
              <Icons.Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="p-2 rounded-md text-slate-700 hover:bg-stone-100 transition"
              aria-label="Toggle menu"
            >
              {open ? <Icons.X className="w-5 h-5" /> : <Icons.Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {mobileSearch && (
          <div className="md:hidden pb-3 pt-1">
            <div className="flex items-center gap-2 bg-stone-100 rounded-lg px-3.5 py-2">
              <Icons.Search className="w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search places, food, hotels..."
                className="bg-transparent flex-1 outline-none text-sm text-slate-700 placeholder-slate-400"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {open && (
          <nav className="lg:hidden pb-3 pt-1 border-t border-stone-200 mt-1">
            <div className="grid grid-cols-3 gap-1 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-amber-700 hover:bg-amber-50 rounded-md transition text-center"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
