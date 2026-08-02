import React, { useContext, useEffect } from 'react'
import {
  ArrowRight,
  Heart,
  Package,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
} from 'lucide-react'
import WishlistCard from '../Components/WishlistCard'
import { WishlistContext } from '../Context/WishlistContext'
import { useNavigate } from 'react-router-dom'


function WishlistSummary({ totalItems, estimatedTotal }) {
  return (
    <aside className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_24px_80px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 lg:sticky lg:top-24">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
          <Package className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Wishlist Summary</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Premium curation overview</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
          <span className="text-sm text-slate-600 dark:text-slate-300">Total Products</span>
          <span className="text-sm font-semibold text-slate-900 dark:text-white">{totalItems}</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
          <span className="text-sm text-slate-600 dark:text-slate-300">Estimated Total Price</span>
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">${estimatedTotal}</span>
        </div>
      </div>


    </aside>
  )
}

function EmptyWishlist() {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-125 items-center justify-center dark:bg-[#0b1120]">
      <div className="w-full max-w-xl rounded-4xl border border-slate-200/80 bg-white/90 px-6 py-10 text-center shadow-[0_24px_80px_-35px_rgba(15,23,42,0.25)] dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <Heart className="h-9 w-9 fill-current" />
        </div>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Your Wishlist is Empty
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Looks like you haven't saved anything yet.
        </p>
        <button
          onClick={() => navigate('/products')}
          type="button"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5"
        >
          <ArrowRight className="h-4 w-4" />
          Explore Products
        </button>
      </div>
    </div>
  )
}

function WishlistSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <div className="p-3">
            <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="space-y-3 px-4 pb-4">
            <div className="h-3 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-1/2 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-10 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  )
}

function WishlistPage() {
  const { wishlistProducts, isLoading, getWishlistProducts } = useContext(WishlistContext)
  const estimatedTotal = wishlistProducts?.reduce((sum, item) => sum + (item.price || 0), 0) || 0;
  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth"
    })
    getWishlistProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:bg-[#0b1120] dark:text-slate-100">
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Saved Items</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight">❤️ My Wishlist</h1>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Save products you love and access them anytime.</p>
            </div>
            <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
              Loading...
            </div>
          </header>
          <WishlistSkeleton />
        </div>
      </div>
    )
  }

  if (!isLoading && (!wishlistProducts || wishlistProducts.length === 0)) {
    return <EmptyWishlist />;
  }


  return (
    <div className="min-h-screen bg-white px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:bg-[#0b1120] dark:text-slate-100 md:mt-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Saved Items</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">❤️ My Wishlist</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Save products you love and access them anytime.</p>
          </div>
          <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            {wishlistProducts?.length} Items Saved
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1.6fr_0.8fr]">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {wishlistProducts?.map((item) => (
              <WishlistCard key={item.id} item={item} />
            ))}
          </div>

          <div className="xl:pt-1">
            <WishlistSummary totalItems={wishlistProducts?.length} estimatedTotal={estimatedTotal} />
          </div>
        </div>
      </div>
    </div>
  )
}

export { EmptyWishlist, WishlistCard, WishlistPage, WishlistSkeleton, WishlistSummary }
export default WishlistPage
