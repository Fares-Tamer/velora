

import { BadgePercent, Heart, Loader, Loader2, Minus, Plus, Star, Trash2 } from 'lucide-react'
import React, { useContext } from 'react'
import { CartContext } from '../Context/CartContext'
import { WishlistContext } from '../Context/WishlistContext';

export default function CartItemCard({ item, price, count }) {
    const { removeFromCart, updateQuantity, loadingAction } = useContext(CartContext)
    const {
        wishlistProducts,
        toggleWishlist,
    } = useContext(WishlistContext);

    const isInWishlist = wishlistProducts?.some(
        (product) => product._id === item._id
    );
    const isIncreasing =
        loadingAction.productId === item._id &&
        loadingAction.action === "increase";

    const isDecreasing =
        loadingAction.productId === item._id &&
        loadingAction.action === "decrease";
    
    const isRemoving = 
        loadingAction.productId === item._id &&
        loadingAction.action === 'remove'
    return <>
        <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_28px_90px_-45px_rgba(15,23,42,0.3)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
            <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
                <div className="grid gap-5 sm:grid-cols-[1fr] lg:grid-cols-[1.2fr_1fr] lg:items-center">
                    <div className="overflow-hidden rounded-4xl bg-slate-100 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.15)] dark:bg-slate-950">
                        <img
                            src={item.imageCover}
                            alt="Elegant sneaker product"
                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                                {item.category.name}
                            </span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                                {item.brand.name}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ">
                                <Star className="h-3.5 w-3.5 fill-amber-300" />
                                {item.ratingsAverage}
                            </span>
                        </div>
                        <div>
                            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
                                {item.title}
                            </h2>
                            <p className="mt-2 text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                                Brand: {item.brand.name}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-end gap-3">
                                <span className="text-3xl font-semibold text-slate-900 dark:text-white">${price}</span>

                            </div>
                            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                                Save $30
                            </span>
                        </div>
                    </div>
                </div>

                <aside className="rounded-4xl border border-slate-200/80 bg-slate-50 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
                    <div className="space-y-4">
                        <div className="rounded-3xl bg-white px-4 py-3 shadow-sm dark:bg-slate-900/90">
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Qty</p>
                            <div className="mt-3 flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-100 p-2 text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                                <button onClick={() => updateQuantity(item._id, count - 1, "decrease")} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm transition duration-200 hover:bg-slate-100 dark:hover:bg-slate-700  dark:bg-slate-950 dark:text-slate-200">
                                    {isDecreasing ? <Loader2 className='w-4 h-4 animate-spin' /> : <Minus className="h-4 w-4" />}
                                </button>
                                <span className="text-lg font-semibold">{count}</span>
                                <button onClick={() => updateQuantity(item._id, count + 1, "increase")} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm transition duration-200 hover:bg-slate-100 dark:hover:bg-slate-700  dark:bg-slate-950 dark:text-slate-200">
                                    {isIncreasing ? <Loader2 className='w-4 h-4 animate-spin' /> : <Plus className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-3 rounded-3xl bg-white px-4 py-4 shadow-sm dark:bg-slate-900/90">
                            <button onClick={() => removeFromCart(item._id)} type="button" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900">
                               {isRemoving ? <Loader2 className='w-4 h-4 animate-spin'/> : <Trash2 className='w-4 h-4 '/>}
                                Remove
                            </button>
                            <button onClick={() => toggleWishlist(item, isInWishlist)} type="button" className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400`}>
                                <Heart className={`h-4 w-4 ${isInWishlist
                                    ? "fill-rose-500 text-rose-500"
                                    : "text-slate-500 hover:text-rose-500"
                                    }
    `} />
                                {
                                    isInWishlist ? "Remove from Wishlist" : "Move to Wishlist"
                                }
                            </button>
                        </div>

                        <div className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                            <div className="flex items-center justify-between">
                                <span>Stock</span>
                                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                                    In Stock
                                </span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    </>

}
