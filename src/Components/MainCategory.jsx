import { ArrowRight, Sparkles } from 'lucide-react'
import React, { useContext } from 'react'
import { CategoriesContext } from '../Context/CategoriesContext'
import { Link, useNavigate } from 'react-router-dom'

export default function MainCategory() {
    const { categories } = useContext(CategoriesContext)
    const bestCategories = categories.slice(0, 4)
    const navigate = useNavigate()
    return (
        <section className='mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8'>
            <div className='mb-8 flex items-center justify-between gap-4'>
                <div>
                    <p className='mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-500'>Curated Categories</p>
                    <h2 className='text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-4xl'>
                        Discover Your Next Favorite
                    </h2>
                </div>
                <Link to={'/categories'} className='hidden text-sm font-medium text-zinc-600 transition-colors duration-200 hover:text-emerald-500 dark:text-zinc-400 sm:block'>
                    View All Categories →
                </Link>
            </div>

            <div className='overflow-x-auto pb-3 scroll-smooth scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'>
                <div className='flex gap-4 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible'>
                    {bestCategories.map((category) => (
                        <article
                            key={category._id}
                            className='group relative h-72 w-72 shrink-0 overflow-hidden rounded-[1.75rem] border border-zinc-200/70 bg-white shadow-[0_24px_80px_-35px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_-30px_rgba(16,185,129,0.35)] dark:border-slate-800 dark:bg-slate-900 sm:h-80 sm:w-72'
                        >
                            <img
                                src={category.image}
                                alt={category.name}
                                className='h-full w-full object-cover transition duration-500 group-hover:scale-110 '
                            />

                            <div className='absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent' />

                            <div onClick={()=>navigate(`/categories/${category._id}`)}  className='absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2 text-white backdrop-blur-md transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 cursor-pointer'>
                                <ArrowRight  className='h-4 w-4' />
                            </div>

                            <div className='absolute inset-x-0 bottom-0 p-5'>
                                <div className='flex items-center gap-2 text-sm font-medium text-emerald-300'>
                                    <Sparkles className='h-4 w-4' />
                                    <span>Featured</span>
                                </div>
                                <h3 className='mt-2 text-xl font-semibold text-white'>{category.name}</h3>
                                <p className='mt-1 text-sm text-white/80'>Explore Collection</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
