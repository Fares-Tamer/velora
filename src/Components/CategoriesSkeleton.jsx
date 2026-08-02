import React from 'react'

export default function CategoriesSkeleton() {
    return <>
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
    </>
}
