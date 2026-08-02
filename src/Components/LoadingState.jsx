import { LoaderCircle } from 'lucide-react'

export default function LoadingState() {
    return (
        <div className="flex min-h-80 items-center justify-center rounded-4xl border border-slate-200/70 bg-white/70 p-8 shadow-[0_25px_80px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70">
            <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <LoaderCircle className="h-8 w-8 animate-spin" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">Loading products...</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Preparing your premium catalog experience.</p>
            </div>
        </div>
    )
}
