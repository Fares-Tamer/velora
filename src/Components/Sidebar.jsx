import React, { useContext, useEffect, useState } from 'react'
import {
    Home,
    LayoutGrid,
    Sparkles,
    X,
    Info,
    Phone,
    LifeBuoy,
    User,
    Package,
    LogOut,
    ArrowRight,
    ShoppingBag
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

export default function Sidebar({ isOpen, onClose, isAuthenticated }) {
    const [mounted, setMounted] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    const { logout } = useContext(AuthContext)
    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!mounted) return

        document.body.style.overflow = isOpen ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen, mounted])

    const mainLinks = [
        { to: '/', label: 'Home', icon: Home },
        { to: '/products', label: 'Products', icon: ShoppingBag },
        { to: '/categories', label: 'Categories', icon: LayoutGrid },
        { to: '/brands', label: 'Brands', icon: Sparkles },
    ]

    const exploreLinks = [
        { to: '/about', label: 'About Us', icon: Info },
        { to: '/contact', label: 'Contact', icon: Phone },
        
    ]

    const handleNavigate = (to) => {
        navigate(to)
        onClose()
    }

    return (
        <>
            <div
                className={`fixed inset-0 z-60 bg-slate-950/60 backdrop-blur-sm transition-all duration-300 md:hidden ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
                onClick={onClose}
            />

            <aside
                className={`fixed right-0 top-0 z-105 flex h-full w-[85%] max-w-sm flex-col justify-between border-l border-slate-200/70 bg-white/95 shadow-[-16px_0_70px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl transition-transform duration-300 md:hidden dark:border-slate-800 dark:bg-slate-900/95 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                    <div className="flex items-start justify-between border-b border-slate-200/70 pb-5 dark:border-slate-800">
                        <div>
                            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                                <span className="text-emerald-500">V</span>elora
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Premium Shopping Experience</p>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:scale-105 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                            aria-label="Close menu"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="mt-6">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                            Main Navigation
                        </p>
                        <div className="space-y-2">
                            {mainLinks.map(({ to, label, icon: Icon }) => {
                                const isActive = location.pathname === to
                                return (
                                    <button
                                        key={to}
                                        type="button"
                                        onClick={() => handleNavigate(to)}
                                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all ${isActive
                                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 shadow-sm dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-400'
                                            : 'border-transparent bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <Icon className="h-4 w-4" />
                                            {label}
                                        </span>
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <div className="mt-8">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                            Explore
                        </p>
                        <div className="space-y-2">
                            {exploreLinks.map(({ to, label, icon: Icon }) => (
                                <button
                                    key={to}
                                    type="button"
                                    onClick={() => handleNavigate(to)}
                                    className="flex w-full items-center justify-between rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    <span className="flex items-center gap-3">
                                        <Icon className="h-4 w-4" />
                                        {label}
                                    </span>
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200/70 bg-white/80 px-5 py-5 dark:border-slate-800 dark:bg-slate-900/80 sm:px-6">
                    {!isAuthenticated ? (
                        <div className="space-y-3">
                            <button
                                type="button"
                                onClick={() => {
                                    handleNavigate('/login')
                                }}
                                className="flex w-full items-center justify-center rounded-2xl bg-linear-to-r from-emerald-500 to-green-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5"
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    handleNavigate('/register')
                                }}
                                className="flex w-full items-center justify-center rounded-2xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                Create Account
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <button
                                type="button"
                                onClick={() => handleNavigate('/profile')}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                <User className="h-4 w-4" />
                                My Profile
                            </button>
                            <button
                                type="button"
                                onClick={() => handleNavigate('/orders')}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                <Package className="h-4 w-4" />
                                Orders
                            </button>
                            <button
                                type="button"
                                onClick={()=>{onClose,logout()}}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-red-500 to-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:-translate-y-0.5"
                            >
                                <LogOut className="h-4 w-4" />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </aside>
        </>
    )
}
