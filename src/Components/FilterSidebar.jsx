import { BadgeCheck, CircleDollarSign, Sparkles, Star, PackageCheck, SlidersHorizontal } from 'lucide-react'

export default function FilterSidebar({ filters, setFilters , priceRange , setPriceRange , clearFilters }) {
  return (
    <aside className=" w-full max-w-sm rounded-[1.75rem] border border-slate-200/70 bg-white/70 p-5 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 lg:block lg:w-80 lg:h-100">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <SlidersHorizontal className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Filters</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Refine your selection</p>
        </div>
      </div>

      <div className="mt-6 space-y-6">


        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Category</p>
          <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                value="Men's Fashion"
                checked={filters.category === "Men's Fashion"}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
              />
              Men's Fashion
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                value="Women's Fashion"
                checked={filters.category === "Women's Fashion"}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
              />
              Women's Fashion
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                value="Electronics"
                checked={filters.category === "Electronics"}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
              />
              Electronics
            </label>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Price Range</p>
            <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
              <CircleDollarSign className="h-4 w-4" />
              <span>${priceRange} - $50000</span>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800/70 dark:bg-slate-950/60">
            <input
              type="range"
              min={0}
              max={50000}
              step={50}
              value={priceRange} 
              onChange={(e)=>{
                setPriceRange(e.target.value)
              }}
              
              className="w-full accent-emerald-500"
            />
          </div>
        </section>
        <button
          onClick={clearFilters}
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-800/70 dark:bg-slate-900/70 dark:text-slate-200"
        >
          <Sparkles className="h-4 w-4" />
          Clear Filters
        </button>
      </div>
    </aside>
  )
}
