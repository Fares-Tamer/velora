import { ArrowRight, Sparkles } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function CategoryCard({category , index}) {
    const navigate = useNavigate()
    return <>
        <article className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/80 shadow-[0_24px_80px_-35px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_-30px_rgba(16,185,129,0.35)] dark:border-slate-800 dark:bg-slate-900">
            <div className="relative h-60 overflow-hidden sm:h-64">
                <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-900/20 to-transparent transition duration-300 group-hover:from-slate-950/85" />
                <div onClick={()=>navigate(`/categories/${category._id}`)} className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/15 p-2 text-white backdrop-blur-md transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    <ArrowRight className="h-4 w-4" />
                </div>
            </div>

            <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="h-4 w-4" />
                    <span>Featured Collection</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {category.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Explore Collection</p>
            </div>
        </article>
    </>
}
