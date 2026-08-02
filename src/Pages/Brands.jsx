import React, { useContext, useEffect, useMemo, useState } from 'react'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import BrandCard from '../Components/BrandCard'
import { BrandsContext } from '../Context/BrandsContext'



export default function Brands() {
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const { brands } = useContext(BrandsContext)


  const filteredBrands = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return brands
    return brands.filter((brand) => brand.name.toLowerCase().includes(query))
  }, [brands, search])

  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth"
    })
    const timer = setTimeout(() => setIsLoading(false), 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_30%)] px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:bg-[#0b1120] dark:text-slate-100 md:mt-16">
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-4xl border border-emerald-500/10 bg-white/80 p-6 shadow-[0_24px_90px_-35px_rgba(16,185,129,0.35)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <Sparkles className="mr-2 h-4 w-4" />
                Signature Labels
              </div>
              <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Shop by Brands
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
                Browse our carefully selected collections and discover products you'll love.
              </p>
            </div>
            <div className="rounded-[1.6rem] border border-slate-200/70 bg-linear-to-br from-emerald-50 via-white to-cyan-50 p-5 shadow-inner dark:border-slate-800 dark:from-emerald-950/40 dark:via-slate-900 dark:to-cyan-950/30">
              <div className="rounded-[1.25rem] border border-white/70 bg-white/70 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Premium Labels</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Favorite names, beautifully curated</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 rounded-4xl border border-white/70 bg-white/80 p-4 shadow-[0_24px_90px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-6">
          <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/60">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search Brands..."
              className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-white"
            />
          </label>
        </div>

        {isLoading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/80 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="h-60 rounded-b-3xl bg-slate-200/80 dark:bg-slate-800/80" />
                <div className="p-5">
                  <div className="h-3 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="mt-3 h-5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="mt-2 h-3 w-1/2 rounded-full bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredBrands.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBrands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-4xl border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Search className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-slate-900 dark:text-white">No Brands Found</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Try another search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
