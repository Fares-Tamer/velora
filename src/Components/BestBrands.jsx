import { ArrowRight, Sparkles } from 'lucide-react'
import { useContext } from 'react'
import { BrandsContext } from '../Context/BrandsContext'
import { Link, useNavigate } from 'react-router-dom'

export default function BestBrands() {
    const { brands } = useContext(BrandsContext)
    const bestBrands = brands.slice(0, 4) 
    const navigate = useNavigate()
    return (
        <section className='bg-white px-4 py-16 transition-colors duration-300 dark:bg-[#0b1120] sm:px-6 lg:px-10'>
            <div className='mx-auto max-w-7xl'>
                <div className='mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
                    <div>
                        <p className='mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-500'>Top Brands</p>
                        <h2 className='text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-4xl'>
                            Shop by Brand
                        </h2>
                    </div>
                    <Link to={'/brands'} className='text-sm font-medium text-zinc-600 transition-colors duration-200 hover:text-emerald-500 dark:text-zinc-400'>
                        Explore all brands →
                    </Link>
                </div>

                <div className='mb-6 rounded-3xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-slate-900/70'>
                    <div className='flex flex-wrap items-center justify-between gap-3'>
                        <div className='flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300'>
                            <Sparkles className='h-4 w-4 text-emerald-500' />
                            Premium brand curation for modern living
                        </div>
                        <div className='flex gap-2'>
                            <span className='rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-300'>
                                Premium Picks
                            </span>
                            <span className='rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-300'>
                                Signature Labels
                            </span>
                        </div>
                    </div>
                </div>

                <div className='overflow-x-auto pb-3 scroll-smooth scrollbar-none'>
                    <div className='flex gap-4 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible'>
                        {bestBrands.map((brand) => (
                            <a
                                key={brand._id}
                                href='#'
                                className='group block min-w-65 shrink-0 rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-slate-900 md:min-w-0'
                            >
                                <div className='relative overflow-hidden rounded-[1.25rem] bg-linear-to-br from-slate-900 via-emerald-600 to-cyan-600 p-5'>
                                    <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_60%)]' />
                                    <div className='relative flex h-24 items-center justify-between'>
                                        <img
                                            src={brand.image}
                                            alt={brand.name}
                                            className='h-12 w-12 rounded-2xl object-cover shadow-lg'
                                        />
                                        <div className='rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm'>
                                            New
                                        </div>
                                    </div>
                                    <div className='relative mt-5 space-y-1'>
                                        <p className='text-lg font-semibold text-white'>{brand.name}</p>
                                        <p className='text-sm text-white/80'>Premium essentials</p>
                                    </div>
                                </div>

                                <div onClick={()=>navigate(`/brands/${brand._id}`)} className='mt-4 flex items-center justify-between'>
                                    <span className='text-sm font-medium text-zinc-700 transition-colors duration-300 group-hover:text-emerald-500 dark:text-zinc-300'>
                                        View Collection
                                    </span>
                                    <ArrowRight className='h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-emerald-500 dark:text-zinc-400' />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
