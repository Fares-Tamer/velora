import { BadgeCheck, Calendar, ChevronRight, MapPin, Package, Phone, ShoppingBag, Star, Truck } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function StatusBadge({ label, tone }) {
    const styles = {
        green: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300',
        amber: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300',
        slate: 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
    }

    return (
        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[tone]}`}>
            {tone === 'green' ? <BadgeCheck className="h-3.5 w-3.5" /> : <Truck className="h-3.5 w-3.5" />}
            {label}
        </span>
    )
}

function InfoRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <div>
                <p className="font-medium text-slate-700 dark:text-slate-300">{label}</p>
                <p>{value}</p>
            </div>
        </div>
    )
}

function SummaryRow({ label, value }) {
    return (
        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
            <span>{label}</span>
            <span className="font-medium text-slate-900 dark:text-white">{value}</span>
        </div>
    )
}
export default function OrdersCard({order}) {
    const navigate = useNavigate() 
    return <>
        <article
            key={order.id}
            className="overflow-hidden rounded-4xl border border-slate-200/80 bg-white/80 shadow-[0_28px_80px_-35px_rgba(15,23,42,0.4)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-950/70"
        >
            <div className="border-b border-slate-200/80 p-5 dark:border-slate-800 sm:p-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="rounded-2xl bg-slate-900 p-2.5 text-white dark:bg-slate-800">
                                <ShoppingBag className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Order Number</p>
                                <p className="text-lg font-semibold">{order.id}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <Calendar className="h-4 w-4 text-emerald-500" />
                            <span>{order.createdAt.split("T")[0]}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        
                        <StatusBadge
                            label={order.isDelivered === 'delivered' ? 'Delivered' : 'Pending'}
                            tone={order.isDelivered === 'delivered' ? 'green' : 'slate'}
                        />
                    </div>
                </div>
            </div>

            <div className="grid gap-6 p-5 lg:grid-cols-[1.1fr_0.9fr] lg:p-6">
                <div className="space-y-5">
                    <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                        <div className="mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-emerald-500" />
                            <h3 className="font-semibold text-slate-900 dark:text-white">Shipping Address</h3>
                        </div>
                        <div className="space-y-3">
                            <InfoRow icon={MapPin} label="Details" value={order.shippingAddress.details} />
                            <InfoRow icon={MapPin} label="City" value={order.shippingAddress.city} />
                            <InfoRow icon={Phone} label="Phone" value={order.shippingAddress.phone} />
                        </div>
                    </div>

                    {/* <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                        <div className="mb-4 flex items-center gap-2">
                            <CreditCard className="h-4 w-4 text-emerald-500" />
                            <h3 className="font-semibold text-slate-900 dark:text-white">Order Summary</h3>
                        </div>
                        <div className="space-y-3">
                            <SummaryRow label="Items Count" value={order.summary.items} />
                            <SummaryRow label="Subtotal" value={order.summary.subtotal} />
                            <SummaryRow label="Shipping" value={order.summary.shipping} />
                            <SummaryRow label="Tax" value={order.summary.tax} />
                            <div className="h-px bg-slate-200 dark:bg-slate-800" />
                            <div className="flex items-center justify-between text-base font-semibold">
                                <span className="text-slate-700 dark:text-slate-300">Total</span>
                                <span className="text-emerald-600 dark:text-emerald-400">{order.summary.total}</span>
                            </div>
                        </div>
                    </div> */}
                </div>

                <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-emerald-500" />
                            <h3 className="font-semibold text-slate-900 dark:text-white">Products</h3>
                        </div>
                        <span className="text-sm text-slate-500 dark:text-slate-400">{order.cartItems.length} items</span>
                    </div>

                    <div className="space-y-3">
                        {order.cartItems.map((product, index) => (
                            <div
                            onClick={()=>navigate(`/products/${product.product._id}`)}
                                key={`${order.id}-${index}`}
                                className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-3 shadow-sm transition-all duration-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-950/80 sm:flex-row cursor-pointer"
                            >
                                <img

                                    src={product.product.imageCover}
                                    alt={product.product.title}
                                    className="h-24 w-full rounded-2xl object-cover sm:h-20 sm:w-20"
                                />

                                <div className="flex-1">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <h4 className="font-semibold text-slate-900 dark:text-white">{product.product.title}</h4>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {product.product.category.name} • {product.product.brand.name}
                                            </p>
                                        </div>
                                        <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{product.price}</div>
                                    </div>

                                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                                        <span className="rounded-full bg-slate-100 px-2.5 py-1 dark:bg-slate-800">Qty {product.count}</span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 dark:bg-slate-800">
                                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                            {product.product.ratingsAverage}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    
                </div>
            </div>
        </article>
    </>
}
