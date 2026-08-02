import { Heart, Menu, Moon, ShoppingCart, Sun, User } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import { DarkModeContext } from '../Context/DarkModeContext'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'
import Sidebar from './Sidebar'
import { WishlistContext } from '../Context/WishlistContext'

export default function Navbar() {
    const { darkMode, setDarkMode } = useContext(DarkModeContext)
    const { isLoggedIn } = useContext(AuthContext)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const { wishlistProducts } = useContext(WishlistContext)
    const navigate = useNavigate()
    const count = wishlistProducts?.length || 0;

    return <>
        <div className='fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 dark:border-zinc-800 backdrop-blur-xl bg-white/80 dark:bg-[#0b1120]'>
            <div className='max-w-7xl mx-auto h-18 flex items-center justify-between'>
                <Link to='' className='pl-4 cursor-pointer dark:text-white'>
                    <h1 className="text-3xl font-black tracking-tight">
                        <span className="text-emerald-500 text-4xl">V</span>elora
                    </h1>
                </Link>
                <div className='md:flex items-center justify-center gap-5 hidden '>
                    <NavLink to={"/products"} className={({ isActive }) =>
                        `relative
font-medium
text-zinc-600
dark:text-zinc-300
hover:text-emerald-500
transition-all
cursor-pointer
${isActive
                            ? "border-b-2 border-emerald-400"
                            : "text-zinc-400 hover:text-gray-700 dark:hover:text-white"
                        }
                            `}>
                        Products
                    </NavLink>
                    <NavLink to={'/categories'} className={({ isActive }) =>
                        `relative
font-medium
text-zinc-600
dark:text-zinc-300
hover:text-emerald-500
transition-all
cursor-pointer
${isActive
                            ? "border-b-2 border-emerald-400"
                            : "text-zinc-400 hover:text-gray-700 dark:hover:text-white"
                        }`}>
                        Categories
                    </NavLink>
                    <NavLink to={'/brands'} className={({ isActive }) =>
                        `relative
font-medium
text-zinc-600
dark:text-zinc-300
hover:text-emerald-500
transition
cursor-pointer
${isActive
                            ? "border-b-2 border-emerald-400"
                            : "text-zinc-400 hover:text-gray-700 dark:hover:text-white"
                        }`}>
                        Brands
                    </NavLink>
                     <NavLink to={'/about'} className={({ isActive }) =>
                        `relative
font-medium
text-zinc-600
dark:text-zinc-300
hover:text-emerald-500
transition
cursor-pointer
${isActive
                            ? "border-b-2 border-emerald-400"
                            : "text-zinc-400 hover:text-gray-700 dark:hover:text-white"
                        }`}>
                        About
                    </NavLink>
                    <NavLink to={'/contact'} className={({ isActive }) =>
                        `relative
font-medium
text-zinc-600
dark:text-zinc-300
hover:text-emerald-500
transition
cursor-pointer
${isActive
                            ? "border-b-2 border-emerald-400"
                            : "text-zinc-400 hover:text-gray-700 dark:hover:text-white"
                        }`}>
                        Contact Us
                    </NavLink>
                </div>
                <div className='flex items-center gap-4 pr-4'>
                    <button onClick={() => navigate('/wishlist')} className="hidden md:block p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition relative">
                        <Heart className='w-5 h-5 cursor-pointer hover:scale-105 transition-all duration-200 dark:text-white' />
                        {count > 0 && (
                            <span className="absolute -top-1 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white shadow-md">
                                {count}
                            </span>
                        )}
                    </button>
                    <button onClick={() => navigate('/cart')} className="hidden md:block p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition">
                        <ShoppingCart className='cursor-pointer hover:scale-105 transition-all duration-200 dark:text-white' />
                    </button>

                    <div className='cursor-pointer' onClick={() => setDarkMode(!darkMode)}>
                        {darkMode ? <Sun className='hover:scale-105 transition-all duration-200 dark:text-white' /> : <Moon className='hover:scale-105 transition-all duration-200 dark:text-white' />}
                    </div>

                    {isLoggedIn ? (
                        <>
                            <div className='hidden md:block p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition'>
                                <User onClick={() => navigate('/profile')} className='cursor-pointer hover:scale-105 transition-all duration-200 dark:text-white' />
                            </div>
                            <button
                                type="button"
                                className='md:hidden p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition'
                                onClick={() => setIsSidebarOpen(true)}
                            >
                                <Menu className='cursor-pointer hover:scale-105 transition-all duration-200 dark:text-white' />
                            </button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => navigate('/login')} className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg hover:shadow-emerald-500/20 transition-all hidden md:block">
                                Sign In
                            </button>
                            <button
                                type="button"
                                className='md:hidden p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition'
                                onClick={() => setIsSidebarOpen(true)}
                            >
                                <Menu className='cursor-pointer hover:scale-105 transition-all duration-200 dark:text-white' />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>

        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} isAuthenticated={isLoggedIn} />
    </>
}
