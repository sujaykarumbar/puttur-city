import { Icons } from "./icons";

type Food = { name: string; description: string; image: string };

type Props = { foods: Food[] };

export default function FoodSection({ foods }: Props) {
  return (
    <section id="food" className="bg-white border-y border-stone-200 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-900 text-white rounded-full text-xs font-semibold mb-4 tracking-wide uppercase">
            <Icons.UtensilsCrossed className="w-3.5 h-3.5" />
            Local Cuisine
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            Taste of Puttur
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Savor authentic Mangalorean and Tuluva delicacies that have made Puttur's food culture legendary.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {foods.map((f, i) => (
            <div
              key={i}
              className="group bg-stone-50 rounded-xl overflow-hidden border border-stone-200 hover:border-amber-300 hover:shadow-xl hover:shadow-stone-900/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-44 overflow-hidden bg-stone-200">
                <img
                  src={f.image}
                  alt={f.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 w-8 h-8 rounded-md bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-sm">
                  <Icons.UtensilsCrossed className="w-4 h-4 text-amber-700" strokeWidth={2.2} />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-amber-700 transition tracking-tight">
                  {f.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
