import React, { useContext, useEffect } from 'react'
import {
  ArrowRight,
  BadgePercent,
  CreditCard,
  Gift,
  Heart,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Trash2,
} from 'lucide-react'
import { CartContext } from '../Context/CartContext'
import CartItemCard from '../Components/CartItemCard'
import { useNavigate } from 'react-router-dom'

function CartPage() {
  const { pageLoading, CartItems, getCartItems, totalCartPrice, grandTotal, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth",
    })
    getCartItems();
  }, [])

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-white px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:bg-[#0b1120] dark:text-slate-100 md:mt-16">
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Saved Items</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight">❤️ My Cart</h1>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Save products you love and access them anytime.</p>
            </div>
            <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
              Loading...
            </div>
          </header>

        </div>
      </div>
    )
  }
  if (!pageLoading && (!CartItems || CartItems.length === 0)) {
    return <EmptyCart />;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100 sm:px-6 lg:px-8 md:mt-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 rounded-4xl border border-slate-200/80 bg-white/90 px-6 py-8 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.2)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-500">Shopping Cart</p>
              <h1 className="mt-3 text-5xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                Shopping Cart
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-400">
                Review your selected products before checkout.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
              <ShoppingCart className="h-5 w-5 text-emerald-500" />
              {CartItems.length} Item
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.7fr_0.95fr] lg:items-start">
          <div className="space-y-8">
            {
              CartItems?.map((item) => {
                return <CartItemCard item={item.product} key={item._id} price={item.price} count={item.count} />
              })
            }

          </div>

          <aside className="lg:sticky lg:top-24">
            <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_30px_90px_-45px_rgba(15,23,42,0.2)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Order Summary</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Order total</h2>
                </div>
                <Package className="h-8 w-8 rounded-2xl border border-slate-200/80 bg-emerald-50 p-2 text-emerald-500 shadow-sm dark:border-slate-700 dark:bg-emerald-500/10" />
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900 dark:text-white">${totalCartPrice}</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-900 dark:text-white">$12.00</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                  <span>Tax</span>
                  <span className="font-semibold text-slate-900 dark:text-white">$9.80</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                  <span>Discount</span>
                  <span className="font-semibold text-emerald-600">-$30.00</span>
                </div>
              </div>

              <div className="my-6 h-px bg-slate-200/80 dark:bg-slate-800" />

              <div className="flex items-center justify-between text-xl font-semibold text-slate-900 dark:text-white">
                <span>Grand Total</span>
                <span>${grandTotal}</span>
              </div>

              <div className="mt-7 space-y-4">
                <button onClick={() => navigate('/checkOut')} type="button" className="inline-flex w-full items-center justify-center rounded-3xl bg-emerald-500 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600">
                  Checkout Now
                </button>
                <button onClick={() => navigate('/products')} type="button" className="inline-flex w-full items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-900 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100 dark:hover:bg-slate-900">
                  Continue Shopping
                </button>
                <button onClick={clearCart} type="button" className="inline-flex w-full items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold hover:text-white transition duration-200 hover:-translate-y-0.5 hover:bg-red-900 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100 dark:hover:bg-red-900">
                  Clear Cart
                </button>
              </div>





              <div className="mt-6 flex items-start gap-3 rounded-3xl bg-slate-900/5 p-4 text-sm text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Secure checkout</p>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Your payment information is protected with encryption and fraud prevention.
                  </p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}

function EmptyCart() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100 sm:px-6 lg:px-8 md:mt-16">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-slate-200/80 bg-white/90 px-8 py-14 text-center shadow-[0_30px_100px_-45px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
          <ShoppingCart className="h-12 w-12" />
        </div>
        <h2 className="mt-8 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Your cart is empty</h2>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
          Looks like you haven't added anything yet. Start exploring premium products and build your perfect cart.
        </p>
        <button onClick={() => navigate('/products')} type="button" className="mt-10 inline-flex items-center justify-center gap-2 rounded-3xl bg-emerald-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600">
          <ArrowRight className="h-4 w-4" />
          Start Shopping
        </button>
      </div>
    </div>
  )
}

export { EmptyCart }
export default CartPage
