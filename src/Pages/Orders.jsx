import React, { useContext, useEffect, useRef, useState } from 'react'
import {
    BadgeCheck,
    Calendar,
    ChevronRight,
    CircleDollarSign,
    CreditCard,
    MapPin,
    Package,
    Phone,
    ShoppingBag,
    Star,
    Truck,
} from 'lucide-react'
import { getUserOrdersAPI } from '../Services/orderServices'
import { CartContext } from '../Context/CartContext'
import OrdersCard from '../Components/OrdersCard'





export default function Orders() {

    const [orders, setOrders] = useState([]);
    const hasOrders = orders.length > 0

    const { cartOwner } = useContext(CartContext);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const ownerId = cartOwner || localStorage.getItem("cartOwner");

        if (!ownerId) return;

        const getUserOrders = async () => {
            try {
                const response = await getUserOrdersAPI(ownerId);
                setOrders(response);
            } catch (error) {
                console.log("Error fetching orders:", error);
            }
        };

        getUserOrders();
    }, [cartOwner]);

    useEffect(() => {
        window.scrollTo({
            top: "0",
            behavior: "smooth"
        })
    }, []) 

    return (
        <main className="min-h-screen px-4 py-6 text-slate-900 transition-colors dark:bg-[#0b1120] dark:text-slate-100 sm:px-6 lg:px-8 md:mt-16">
            <section className="mx-auto max-w-6xl">
                <header className="mb-8 flex flex-col gap-4 rounded-4xl border border-slate-200/80 bg-white/70 p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                            <Package className="h-4 w-4" />
                            My Orders
                        </div>
                        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">My Orders</h1>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
                            Track all your previous purchases.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                        {orders.length} Orders
                    </div>
                </header>

                {hasOrders ? (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <OrdersCard key={order.id} order={order} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-4xl border border-slate-200/80 bg-white/80 p-10 text-center shadow-[0_30px_90px_-35px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
                            <Package className="h-10 w-10" />
                        </div>
                        <h2 className="mt-6 text-2xl font-semibold">No Orders Yet</h2>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
                            Looks like you haven't placed any orders yet.
                        </p>
                        <button
                            type="button"
                            className="mt-6 inline-flex items-center justify-center rounded-full bg-linear-to-r from-emerald-500 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            Start Shopping
                        </button>
                    </div>
                )}
            </section>
        </main>
    )
}
