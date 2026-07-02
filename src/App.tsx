import { useState, useMemo, useEffect } from "react";
import {
  categories,
  allPlaces,
  cityStats,
  localFoods,
  festivals,
  type Place,
} from "./data/putturData";
import { Icons } from "./components/icons";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import CategoryNav from "./components/CategoryNav";
import PlaceCard from "./components/PlaceCard";
import PlaceDetailModal from "./components/PlaceDetailModal";
import FoodSection from "./components/FoodSection";
import FestivalsSection from "./components/FestivalsSection";
import MapSection from "./components/MapSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredPlaces = useMemo(() => {
    let places = activeCategory === "all"
      ? allPlaces
      : allPlaces.filter((p) => p.category === activeCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      places = places.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.highlights || []).some((h) => h.toLowerCase().includes(q))
      );
    }
    return places;
  }, [activeCategory, searchQuery]);

  const ArrowUpIcon = Icons["ArrowUpRight"];

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 font-sans">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />

      <main>
        <Hero />
        <Stats stats={cityStats} />
        <AboutSection />

        {/* Explore Section */}
        <section id="explore" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-900 text-white rounded-full text-xs font-semibold mb-4 tracking-wide uppercase">
              <Icons.Compass className="w-3.5 h-3.5" />
              Explore Puttur
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
              Discover Every Corner
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Browse all the famous places of Puttur Taluk — hotels, restaurants, temples, tourist spots, hospitals and more, with one-click interactive maps.
            </p>
          </div>

          <CategoryNav
            categories={categories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />

          {/* Results count */}
          <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
            <p className="text-sm text-slate-600">
              Showing <span className="font-semibold text-slate-900">{filteredPlaces.length}</span> {filteredPlaces.length === 1 ? "place" : "places"}
              {activeCategory !== "all" && (
                <> in <span className="font-semibold text-amber-700">{categories.find(c => c.id === activeCategory)?.name}</span></>
              )}
            </p>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 mt-6">
              <Icons.Search className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-slate-800 mb-1">No results found</h3>
              <p className="text-slate-500">Try a different category or search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onClick={() => setSelectedPlace(place)}
                />
              ))}
            </div>
          )}
        </section>

        <FoodSection foods={localFoods} />
        <FestivalsSection festivals={festivals} />
        <MapSection />
      </main>

      <Footer />

      {selectedPlace && (
        <PlaceDetailModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
        />
      )}

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-slate-900 hover:bg-amber-600 text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUpIcon className="w-5 h-5 rotate-[-45deg]" />
        </button>
      )}
    </div>
  );
}
