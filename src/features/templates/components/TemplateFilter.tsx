import { useEffect, useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useTemplateStore } from '@/store/templates';

interface TemplateFilterProps {
  matchingCount: number;
}

export function TemplateFilter({ matchingCount }: TemplateFilterProps) {
  const searchQuery = useTemplateStore((s) => s.searchQuery);
  const setSearchQuery = useTemplateStore((s) => s.setSearchQuery);
  
  const selectedCategory = useTemplateStore((s) => s.selectedCategory);
  const setSelectedCategory = useTemplateStore((s) => s.setSelectedCategory);

  const sortBy = useTemplateStore((s) => s.sortBy);
  const setSortBy = useTemplateStore((s) => s.setSortBy);

  // Local state for debouncing
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(localSearch);
    }, 200); // 200ms debounce prevents rendering heavy arrays layout calculations on every keystroke

    return () => clearTimeout(handler);
  }, [localSearch, setSearchQuery]);

  const categories = [
    'All',
    'SaaS',
    'Portfolio',
    'Agency',
    'Resume',
    'Startup',
    'Personal Branding',
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Search Input and Sort Selection Row */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between border-b border-white/5 pb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search templates (e.g. platform, creative...)"
            className="w-full rounded-xl bg-slate-900 border border-white/5 pl-10 pr-9 py-2.5 text-xs font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
          />
          {localSearch && (
            <button
              onClick={() => setLocalSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Dynamic Filters Options */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5 text-violet-400" />
            <span>Sort by:</span>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popular' | 'alpha' | 'difficulty')}
            className="rounded-xl bg-slate-900 border border-white/5 px-3 py-2 text-xs font-bold text-slate-350 focus:outline-none focus:border-violet-500/50 cursor-pointer"
          >
            <option value="popular">Popularity (Likes)</option>
            <option value="alpha">Alphabetical (A-Z)</option>
            <option value="difficulty">Complexity Level</option>
          </select>

          <span className="text-xs font-bold text-slate-500">
            <strong className="text-slate-300 font-extrabold">{matchingCount}</strong> items
          </span>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-4 py-2 text-[11px] font-bold transition-all border ${
                isActive
                  ? 'bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-600/15'
                  : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-white hover:border-white/10 hover:bg-slate-900/60'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
