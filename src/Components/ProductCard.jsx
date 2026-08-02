import { Heart, ShoppingBag, Star, Eye, Loader, Loader2 } from 'lucide-react'
import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { WishlistContext } from '../Context/WishlistContext'
import { CartContext } from '../Context/CartContext'
import { AuthContext } from '../Context/AuthContext'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const {
    wishlistProducts,
    toggleWishlist,
  } = useContext(WishlistContext);

  const {
    CartItems,
    toggleCart,
    loadingProductId,
    loadingAction
  } = useContext(CartContext)
  const { requireAuth } = useContext(AuthContext)
  const isInWishlist = wishlistProducts?.some(
    (item) => item._id === product._id || item.id === product._id
  );

  const isInCart = CartItems?.some(
    (item) => item.product._id === product._id
  ) ?? false;

  const isRemoving =
    loadingAction.productId === product._id &&
    loadingAction.action === 'remove'

  const isAdding =
    loadingAction.productId === product._id &&
    loadingAction.action === 'adding'
  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-3 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_30px_90px_-25px_rgba(16,185,129,0.25)] dark:border-slate-800/70 dark:bg-slate-900/80">
      <div className="relative overflow-hidden rounded-2xl">


        <button
          type="button"
          onClick={() => {
            if (!requireAuth()) return;
            toggleWishlist(product, isInWishlist)
          }}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/80 shadow-lg backdrop-blur transition-all duration-300 hover:scale-110 dark:bg-slate-900/80"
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

        <div onClick={() => navigate(`/products/${product._id}`)} className="cursor-pointer aspect-square overflow-hidden rounded-[1.4rem] bg-linear-to-br from-slate-100 via-slate-200 to-slate-300 dark:from-slate-800 dark:via-slate-700 dark:to-slate-600">
          <img
            src={product.imageCover}
            alt="Premium product"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      <div className="px-2 pb-2 pt-4">
        <h3 className="mt-2 line-clamp-2 text-base font-semibold text-slate-900 transition-colors duration-300 dark:text-white">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-0.5 text-amber-500">
            <Star className="h-4 w-4 fill-current" />

          </div>
          <span className="text-sm text-slate-500 dark:text-slate-400">{product.ratingsAverage}</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Price</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">${product.price}</span>

            </div>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            In Stock
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            disabled={isAdding || isRemoving}
            onClick={(e) => {
              if (!requireAuth()) return;
              toggleCart(product, isInCart);
            }}
            type="button"

            className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed ${isInCart
              ? "bg-red-500 hover:bg-red-600 shadow-red-500/20 hover:shadow-red-500/30"
              : "bg-linear-to-r from-emerald-500 to-emerald-600 shadow-emerald-500/20 hover:shadow-emerald-500/30"
              }`}
          >
            {
              isAdding || isRemoving ? <Loader2 className='h-4 w-4 animate-spin' /> : <ShoppingBag className="h-4 w-4" />
            }
            {
              isInCart ? "Remove from Cart" : "Add To Cart"
            }
          </button>
          <button
            onClick={() => navigate(`/products/${product._id}`)}
            type="button"
            className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-800/70 dark:bg-slate-900/70 dark:text-slate-200"
          >
            <Eye className="h-4 w-4" />
            Quick View
          </button>
        </div>
      </div>
    </article>
  )
}
