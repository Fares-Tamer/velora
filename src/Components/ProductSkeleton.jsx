export default function ProductSkeleton() {
    return (
        <div className="animate-pulse overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-3 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-[#0b1120]">
            <div className="aspect-square rounded-2xl bg-slate-200/80 dark:bg-slate-800/80" />
            <div className="px-2 pb-2 pt-4">
                <div className="h-3 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="mt-3 h-5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="mt-2 h-5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="mt-4 flex items-center justify-between">
                    <div className="space-y-2">
                        <div className="h-3 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
                        <div className="h-5 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
                    </div>
                    <div className="h-8 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
                </div>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <div className="h-11 flex-1 rounded-2xl bg-slate-200 dark:bg-slate-800" />
                    <div className="h-11 w-full rounded-2xl bg-slate-200 dark:bg-slate-800 sm:w-24" />
                </div>
            </div>
        </div>
    )
}
