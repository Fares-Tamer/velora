import { Heart, ShoppingBag, ShoppingCart, Star, Trash2 } from 'lucide-react'
import React, { useContext } from 'react'
import { WishlistContext } from '../Context/WishlistContext'
import { CartContext } from '../Context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function WishlistCard({ item }) {
    const { removeFromWishlist } = useContext(WishlistContext)
    const navigate = useNavigate() 
    const {
        CartItems,
        toggleCart
    } = useContext(CartContext)

    const isInCart = CartItems?.some(
        (product) => product.product._id === item?._id
    ) ?? false;

    return (
        <article className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-[0_24px_80px_-35px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/80 flex flex-col justify-between">
            <div className="relative overflow-hidden rounded-2xl p-3">
                <button
                    type="button"
                    className="absolute right-5 top-5 z-10 rounded-full bg-white/90 p-2 text-red-500 shadow-sm transition duration-300 hover:scale-110 hover:bg-red-50 dark:bg-slate-900/90 dark:text-red-400 dark:hover:bg-red-950/30"
                    aria-label="Save item"
                >
                    <Heart className="h-4 w-4 fill-red-500 animate-pulse" />
                </button>

                <div onClick={() => navigate(`/products/${item._id}`)} className="overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
                    <img
                        src={item.imageCover}
                        alt={item.name}
                        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                </div>
            </div>

            <div className="px-4 pb-4">
                <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">
                        {item.category.name}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.brand.name}
                    </span>
                </div>

                <h3
                    className="mt-4 text-lg font-semibold text-slate-900 dark:text-white"
                    style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {item.title}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-slate-800 dark:text-slate-100">{item.ratingsAverage}</span>
                    <span>({item.reviews} Reviews)</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                        <p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.stock === 'In Stock' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        {item.stock}
                    </div>
                </div>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleCart(item, isInCart);
                        }}
                        type="button"
                        className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 ${isInCart
                            ? "bg-red-500 hover:bg-red-600 shadow-red-500/20 hover:shadow-red-500/30"
                            : "bg-linear-to-r from-emerald-500 to-emerald-600 shadow-emerald-500/20 hover:shadow-emerald-500/30"
                            }`}
                    >
                        <ShoppingBag className="h-4 w-4" />
                        {isInCart ? "Remove from Cart" : "Add To Cart"}
                    </button>
                    <button
                        onClick={() => removeFromWishlist(item._id)}
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 px-4 py-3 text-sm font-semibold hover:text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:bg-red-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-red-800"
                    >
                        <Trash2 className="h-4 w-4" />
                        Remove
                    </button>
                </div>
            </div>
        </article>
    )


}
