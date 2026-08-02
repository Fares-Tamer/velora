import { RefreshCw, Search } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function EmptyProduct() {
    const navigate = useNavigate()
    return <> 
        <div className="w-full rounded-4xl border border-slate-200/70 bg-white/70 p-8 text-center shadow-[0_25px_80px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ">
                <Search className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-white">No products found</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">
                Try changing your search or filters to explore our full catalog.
            </p>
            <button
            onClick={()=>navigate('/products')}
                type="button"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5"
            >
                <RefreshCw className="h-4 w-4" />
                return
            </button>
        </div>

    </>
}
