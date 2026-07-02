import type { Category } from "../data/putturData";
import { categoryIcons } from "./icons";

type Props = {
  categories: Category[];
  activeCategory: string;
  onSelect: (id: string) => void;
};

export default function CategoryNav({ categories, activeCategory, onSelect }: Props) {
  return (
    <div className="bg-white rounded-xl border border-stone-200 p-2">
      <div className="grid grid-cols-5 lg:grid-cols-10 gap-1.5">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          const Icon = categoryIcons[cat.id] || categoryIcons.all;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`relative flex flex-col items-center gap-1.5 py-3 px-1.5 rounded-lg font-medium transition-all ${
                isActive
                  ? "bg-slate-900 text-white shadow-md"
                  : "text-slate-700 hover:bg-stone-100"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={2} />
              <span className="text-[11px] font-semibold leading-tight text-center">
                {cat.name}
              </span>
              {isActive && cat.count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 bg-amber-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
