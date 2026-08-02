import React, { useContext, useEffect } from 'react'
import {
  BadgeCheck,
  Building2,
  CarTaxiFront,
  CircleAlert,
  CreditCard,
  Lock,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { CartContext } from '../Context/CartContext'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { OrderSchema } from '../SchemaValidation/OrderSchema'
import { createCashOrderAPI } from '../Services/orderServices'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'



function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
      <span>{label}</span>
      <span className="font-medium text-slate-900 dark:text-white">{value}</span>
    </div>
  )
}

export default function CheckOut() {
  const { totalCartPrice, grandTotal, CartItems, cartID, getCartItems } = useContext(CartContext)
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      "details": "",
      "phone": "",
      "city": "",
    },
    resolver: zodResolver(OrderSchema)
  })


  const cashOnDelivery = async (detailsOrder) => {
    try {
      const response = await createCashOrderAPI(detailsOrder, cartID);

      if (response.status === "success") {
        toast.success("Order placed successfully 🎉");

        await getCartItems();

        navigate("/orders");
      }

    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Something went wrong."
      );
    }
  };

  useEffect(() => {
    scrollTo({
      top:"0",
      behavior:"smooth"
    })
  }, [])
  return (
    <main className="min-h-screen  px-4 py-6 text-slate-900 transition-colors dark:bg-[#0b1120] dark:text-slate-100 sm:px-6 lg:px-8">
      <section className="mx-auto flex max-w-6xl items-center justify-center md:mt-16">
        <article className="w-full overflow-hidden rounded-4xl border border-slate-200/80 bg-white/80 shadow-[0_25px_80px_-25px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/70">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            <div className="p-6 sm:p-8 lg:p-10">
              <header className="mb-8 space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <ShoppingBag className="h-4 w-4" />
                  Checkout
                </div>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Checkout</h1>
                <p className="max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
                  Complete your shipping information to place your order.
                </p>
              </header>

              <form className="space-y-8" aria-label="Checkout form">
                <section className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-2xl bg-slate-900 p-2.5 text-white dark:bg-slate-800">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">Shipping Address</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Your order will be delivered to this address.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block" htmlFor="shippingAddress.details">
                      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                        <Building2 className="h-4 w-4" /> Shipping Details
                      </span>
                      <textarea
                        id="shippingAddress.details"
                        {...register("details")}
                        rows="4"
                        placeholder="Apartment, Street, Building..."
                        className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/20 ${errors.details
                          ? "border-red-500 focus:border-red-500"
                          : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                          }`}
                      />
                    </label>
                    {
                      errors.details && (
                        <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                          <CircleAlert size={16} />
                          <span>{errors.details.message}</span>
                        </div>
                      )
                    }

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block" htmlFor="shippingAddress.phone">
                        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                          <Phone className="h-4 w-4" /> Phone Number
                        </span>
                        <input
                          id="shippingAddress.phone"
                          {...register("phone")}
                          type="tel"
                          placeholder="+20 123 456 7890"
                          className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/20 ${errors.phone
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                            }`}
                        />
                      </label>
                      {
                        errors.phone && (
                          <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                            <CircleAlert size={16} />
                            <span>{errors.phone.message}</span>
                          </div>
                        )
                      }

                      <label className="block" htmlFor="shippingAddress.city">
                        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                          <Building2 className="h-4 w-4" /> City
                        </span>
                        <input
                          id="shippingAddress.city"
                          {...register("city")}
                          type="text"
                          placeholder="Cairo"
                          className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/20 ${errors.city
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                            }`}
                        />
                      </label>
                      {
                        errors.city && (
                          <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                            <CircleAlert size={16} />
                            <span>{errors.city.message}</span>
                          </div>
                        )
                      }
                    </div>
                  </div>
                </section>

                <section className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-500 p-2.5 text-white">
                      <CreditCard className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">Payment Method</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Choose a secure way to pay.</p>
                    </div>
                  </div>

                  <div className=" flex space-x-3">
                    <button
                      onClick={handleSubmit(cashOnDelivery)}
                      type="button"
                      title='Pay when your order arrives.'
                      className={`flex w-full items-center gap-4 rounded-2xl border border-gray-300 focus:border-emerald-500  p-4 transition-all duration-300 `}
                    ><Package className='h-5 w-5' /> Cash On Delivery</button>
                  </div>
                </section>
              </form>
            </div>

            <aside className="border-t border-slate-200/80 bg-slate-50/70 p-6 sm:p-8 lg:border-l lg:border-t-0 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="rounded-4xl border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.4)] dark:border-slate-800 dark:bg-slate-950/80">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl bg-slate-900 p-2.5 text-white dark:bg-slate-800">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">Order Summary</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Your order is ready to be placed.</p>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                  <SummaryRow label="Items" value={CartItems.length} />
                  <SummaryRow label="Subtotal" value={`$${totalCartPrice}`} />
                  <SummaryRow label="Shipping" value="$12.00" />
                  <SummaryRow label="Tax" value="$9.80" />
                  <SummaryRow label="Discount" value="-$30.00" />
                </div>

                <div className="my-5 h-px bg-slate-200 dark:bg-slate-800" />

                <div className="flex items-center justify-between text-base font-semibold">
                  <span className="text-slate-700 dark:text-slate-300">Total</span>
                  <span className="text-slate-950 dark:text-white">${grandTotal}</span>
                </div>

                <button
                onClick={() => navigate('/cart')}
                  type="button"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-emerald-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30"
                >
                  <CarTaxiFront className="h-4 w-4" />
                  Return To Cart
                </button>

                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <div className="flex items-center gap-2 font-medium">
                    <ShieldCheck className="h-4 w-4" />
                    Secure Checkout
                  </div>
                  <p className="mt-1 text-xs leading-5 opacity-90">
                    Your payment information is encrypted and protected.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </article>
      </section>
    </main>
  )
}
