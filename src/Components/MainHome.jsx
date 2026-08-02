import React from 'react'
import heroImage from '../assets/e-commerce image.jpg'
import { Navigate, useNavigate } from 'react-router-dom'
export default function MainHome() {
    const navigate = useNavigate()
    return <>
        <div className='max-w-7xl mx-auto py-25  md:py-30 flex flex-col items-center justify-between gap-10 md:flex-row '>
            <div className='flex flex-col items-start justify-center gap-6 md:justify-start pl-2 md:pl-0'>
                <h1 className='text-4xl font-bold md:text-6xl '>Find Everything You Love</h1>
                <p className='text-lg text-zinc-600 dark:text-zinc-400 md:text-xl'>
                    Discover a world of premium products tailored to your needs.
                </p>
                <button onClick={()=>navigate('/products')} className='bg-emerald-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-emerald-600 hover:shadow-emerald-500/20 transition-all duration-200 cursor-pointer'>
                    Shop Now
                </button>
            </div>
            <div className="relative flex justify-center items-center py-10 lg:py-0">

                
                <div className="absolute w-105 h-105 rounded-full bg-emerald-500/20 blur-[120px]"></div>
                <div className="absolute -bottom-10 right-5 w-48 h-48 rounded-full bg-cyan-500/20 blur-[80px]"></div>

                {/* Hero Image Card */}
                <div className="relative z-10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-700 rounded-4xl shadow-2xl p-6 hover:scale-[1.02] transition-all duration-500">

                    <img
                        src={heroImage}
                        alt="Velora Shopping"
                        className="w-75 sm:w-95 lg:w-125 object-contain drop-shadow-2xl animate-float"
                    />

                </div>

                {/* Floating Badge */}
                <div className="absolute top-10 -left-4 bg-white dark:bg-slate-800 shadow-xl rounded-2xl px-4 py-3 border border-slate-200 dark:border-slate-700 animate-bounce z-100">

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Trusted by
                    </p>

                    <h3 className="font-bold text-emerald-500">
                        10K+ Customers
                    </h3>

                </div>

                

            </div>
        </div>
    </>
}