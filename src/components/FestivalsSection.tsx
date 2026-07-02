import { Icons } from "./icons";

type Festival = { name: string; fullName: string; month: string; description: string; image: string };

type Props = { festivals: Festival[] };

export default function FestivalsSection({ festivals }: Props) {
  return (
    <section id="festivals" className="py-20 sm:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-900 text-white rounded-full text-xs font-semibold mb-4 tracking-wide uppercase">
            <Icons.Calendar className="w-3.5 h-3.5" />
            Festivals & Culture
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            Vibrant Celebrations
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Puttur comes alive with cultural festivities throughout the year, blending Tulu, Beary and Kodava traditions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {festivals.map((f, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl overflow-hidden border border-stone-200 hover:border-amber-300 hover:shadow-xl hover:shadow-stone-900/5 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="relative sm:w-2/5 h-48 sm:h-auto overflow-hidden bg-stone-200">
                  <img
                    src={f.image}
                    alt={f.fullName}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-md text-[11px] font-semibold text-slate-800 shadow-sm">
                    <Icons.Calendar className="w-3 h-3 text-amber-700" />
                    {f.month}
                  </div>
                </div>
                <div className="p-5 sm:p-6 sm:w-3/5 flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-amber-700 transition tracking-tight">
                    {f.fullName}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
