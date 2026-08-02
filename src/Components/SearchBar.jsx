import { Search, SlidersHorizontal } from 'lucide-react'

export default function SearchBar({ filters, setFilters }) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <label className="flex flex-1 items-center rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-xl transition-all duration-300 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10 dark:border-slate-800/70 dark:bg-slate-900/70">
        <Search className="mr-3 h-5 w-5 text-slate-400 transition-colors duration-300 dark:text-slate-500" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              search: e.target.value,
            }))
          }
          placeholder="Search products..."
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-200 dark:placeholder:text-slate-500"
        />
      </label>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm font-medium text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-800/70 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </button>

        <select value={filters.sort} onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            sort: e.target.value,
          }))
        } className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm font-medium text-slate-600 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800/70 dark:bg-slate-900/70 dark:text-slate-200">
          <option value="">Newest</option>
          <option value="low to high">Price: Low to High</option>
          <option value="high to low">Price: High to Low</option>
        </select>
      </div>
    </div>
  )
}
