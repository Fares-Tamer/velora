import React, { useContext, useEffect, useMemo, useState } from 'react'
import {
    Calendar,
    ChevronLeft,
    ChevronRight,
    Heart,
    Package,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Star,
    Tag,
    Truck,
} from 'lucide-react'
import { useParams } from 'react-router-dom'
import { getSpecificProduct } from '../Services/productsAPI'
import { ProductsContext } from '../Context/ProductsContext'
import ProductSkeleton from '../Components/ProductSkeleton'
import { WishlistContext } from '../Context/WishlistContext'
import { CartContext } from '../Context/CartContext'
import { AuthContext } from '../Context/AuthContext'
import toast from 'react-hot-toast'
export default function SpecificProducts() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [activeImage, setActiveImage] = useState(0)
    const [isWishlisted, setIsWishlisted] = useState(false)
    const { requireAuth } = useContext(AuthContext)
    const {
        wishlistProducts,
        toggleWishlist,
    } = useContext(WishlistContext);

    const {
        CartItems,
        toggleCart
    } = useContext(CartContext)

    const specificProduct = async () => {
        const response = await getSpecificProduct(id)
        setProduct(response.data)
    }

    const isInWishlist = wishlistProducts?.some(
        (item) => item._id === product?._id || item.id === product?._id
    );

    const isInCart = CartItems?.some(
        (item) => item.product._id === product?._id
    ) ?? false;

    useEffect(() => {
        window.scrollTo({
            top: "0",
            behavior: "smooth"
        })
    }, [])

    useEffect(() => {
        specificProduct()
    }, [id])

    const reviews = useMemo(() => product?.reviews?.slice(0, 5) || [], [product])
    const images = useMemo(() => product?.images?.length ? product.images : [product?.imageCover], [product])

    const formatDate = (value) => {
        if (!value) return '—'
        return new Date(value).toLocaleDateString('en', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }

    if (!product) {
        return (
            <div className='dark:bg-[#0b1120]'>
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10 ">
                    <ProductSkeleton />
                </div>
            </div>

        )
    }

    const ratingStars = Array.from({ length: 5 }, (_, index) => index < Math.round(product.ratingsAverage || 0))
    const mainImage = images[activeImage] || product.imageCover
    
    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_30%)] px-2 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:bg-[#0b1120] dark:text-slate-100 md:mt-16">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    <section className="rounded-4xl border border-white/70 bg-white/80  shadow-[0_24px_90px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1120] sm:p-6 max-w-90 sm:min-w-full">
                        <div className="overflow-hidden rounded-[1.6rem] border border-slate-200/70 bg-slate-50 p-3 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/60">
                            <img
                                src={mainImage}
                                alt={product.title}
                                className="h-90 w-full rounded-[1.25rem] object-cover transition duration-500 sm:h-115 lg:h-140"
                            />
                        </div>

                        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                            {images.map((image, index) => (
                                <button
                                    key={`${image}-${index}`}
                                    type="button"
                                    onClick={() => setActiveImage(index)}
                                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border transition duration-200 hover:scale-105 sm:h-24 sm:w-24 ${activeImage === index
                                        ? 'border-emerald-500 shadow-md shadow-emerald-500/20'
                                        : 'border-slate-200 bg-white hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800'
                                        }`}
                                >
                                    <img src={image} alt={`${product.title} ${index + 1}`} className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-4xl border border-white/70 bg-white/80  shadow-[0_24px_90px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1120] px-2 sm:px-0 py-5 sm:py-0 sm:p-7 lg:p-8 max-w-90 sm:min-w-full">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-400">
                                {product.category?.name}
                            </span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {product.brand?.name}
                            </span>
                        </div>

                        <div className="mt-4 flex items-start justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{product.title}</h1>
                                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <div className="flex items-center gap-1">
                                        {ratingStars.map((star, index) => (
                                            <Star key={index} className={`h-4 w-4 ${star ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                                        ))}
                                    </div>
                                    <span className="font-semibold text-slate-800 dark:text-slate-100">{product.ratingsAverage}</span>
                                    <span>({product.ratingsQuantity} Reviews)</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={()=>{
                                    if(!requireAuth()) return;
                                    toggleWishlist(product,isInWishlist) 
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

                        <div className="mt-6 text-3xl font-semibold text-emerald-600 dark:text-emerald-400">
                            ${product.price}
                        </div>

                        <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-[15px]">
                            {product.description}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                                <Package className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                <span className="font-medium">{product.quantity > 0 ? 'In Stock' : 'Out of Stock'}</span>
                            </div>
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                {product.quantity > 0 ? `${product.quantity} available` : 'Currently unavailable'}
                            </span>
                            <div className="ml-auto flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                                <Truck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                <span>🔥 {product.sold} Sold</span>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <button
                                onClick={(e) => {
                                    if(!requireAuth()) return;
                                    toggleCart(product, isInCart);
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
                           
                        </div>

                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                            {[
                                { icon: Tag, label: 'Brand', value: product.brand?.name },
                                { icon: ShieldCheck, label: 'Category', value: product.category?.name },
                                { icon: Package, label: 'SubCategory', value: product.subcategory?.[0]?.name || '—' },
                                { icon: Calendar, label: 'Created', value: formatDate(product.createdAt) },
                            ].map(({ icon: Icon, label, value }) => (
                                <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <section className="mt-8 rounded-4xl border border-white/70 bg-white/80 shadow-[0_24px_90px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1120] px-2 pb-3 sm:pb-0 sm:px-0 sm:p-7 max-w-90 sm:min-w-full">
                    <div className="flex items-center justify-between gap-3 ">
                        <div>
                            <h2 className="sm:text-xl font-semibold tracking-tight pl-2 pt-2">Customer Reviews</h2>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 pl-2 ">What shoppers are saying about this product.</p>
                        </div>
                        
                    </div>

                    <div className="mt-6 grid gap-4 lg:grid-cols-2">
                        {reviews.length ? reviews.map((review, index) => (
                            <article key={review._id || index} className="rounded-[1.4rem] border border-slate-200 bg-slate-50/80 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                                        {review.user?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 dark:text-slate-100">{review.user?.name || 'Anonymous'}</p>
                                        <div className="mt-1 flex items-center gap-1">
                                            {Array.from({ length: 5 }, (_, starIndex) => (
                                                <Star key={starIndex} className={`h-3.5 w-3.5 ${starIndex < Math.round(review.rating || 0) ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{review.review}</p>
                                <p className="mt-4 text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                                    {formatDate(review.createdAt)}
                                </p>
                            </article>
                        )) : (
                            <div className="rounded-[1.4rem] border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                                No reviews yet for this product.
                            </div>
                        )}
                    </div>
                </section>


            </div>
        </div>
    )
}
