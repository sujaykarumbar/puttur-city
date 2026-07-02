import { categoryIcons } from "./icons";

type Stat = { label: string; value: string; category: string };

type Props = { stats: Stat[] };

export default function Stats({ stats }: Props) {
  return (
    <section className="relative -mt-12 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {stats.map((s, i) => {
          const Icon = categoryIcons[s.category] || categoryIcons.all;
          return (
            <div
              key={i}
              className="bg-white rounded-xl p-4 sm:p-5 border border-stone-200 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/10 transition-all cursor-default"
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-amber-700" strokeWidth={2.2} />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {s.value}
                </div>
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium pl-0.5">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
