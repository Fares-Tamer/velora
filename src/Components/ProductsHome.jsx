

import React, { useContext } from 'react'
import { WishlistContext } from '../Context/WishlistContext';
import { Heart, Star } from 'lucide-react';
import { AuthContext } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function ProductsHome({ product }) {
    const {
        wishlistProducts,
        toggleWishlist,
    } = useContext(WishlistContext);
    const navigate = useNavigate()
    const { requireAuth } = useContext(AuthContext)
    const isInWishlist = wishlistProducts?.some(
        (item) => item._id === product._id || item.id === product._id
    );
    return <>
        <article
            key={product.id}
            className="group rounded-[1.75rem] border border-zinc-200 bg-zinc-50/80 p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-slate-900/80"
        >
            <div className="relative overflow-hidden rounded-3xl">
                <img
                    onClick={() => navigate(`/products/${product.id}`)}
                    src={product.imageCover}
                    alt={product.name}
                    className="h-56 cursor-pointer w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                    type="button"
                    onClick={() => {
                        if (!requireAuth()) return;
                        toggleWishlist(product, isInWishlist)
                    }}
                    className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 shadow-lg backdrop-blur transition-all duration-300 hover:scale-110 dark:bg-slate-900/80"
                >
                    <Heart
                        className={`
      h-5
      w-5
      transition-all
      duration-300

      ${isInWishlist
                                ? "fill-rose-500 text-rose-500"
                                : "text-slate-500 hover:text-rose-500"
                            }
    `}
                    />
                </button>
            </div>

            <div className="px-2 pb-2 pt-4">
                <div className="mb-2 flex items-center gap-1 text-sm font-medium text-emerald-500 dark:text-emerald-400">
                    <Star className="h-4 w-4 fill-current" />
                    <span>{product.ratingsAverage}</span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 transition-colors duration-300 dark:text-white">
                    {product.title}
                </h3>
                <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-semibold text-emerald-500 dark:text-emerald-400">
                        {product.price}
                    </span>
                    <span className="text-sm text-zinc-500 transition-colors duration-300 dark:text-zinc-400">
                        Premium
                    </span>
                </div>
            </div>
        </article>
    </>
}
