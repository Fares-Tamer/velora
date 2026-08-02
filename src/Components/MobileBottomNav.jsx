import {
    House,
    ShoppingBag,
    Heart,
    ShoppingCart,
    User,
} from "lucide-react";
import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { WishlistContext } from "../Context/WishlistContext";

export default function MobileBottomNav() {
    const navItems = [
        { title: "Home", path: "/", icon: House },
        { title: "Products", path: "/products", icon: ShoppingBag },
        { title: "Wishlist", path: "/wishlist", icon: Heart },
        { title: "Cart", path: "/cart", icon: ShoppingCart },
        { title: "Profile", path: "/profile", icon: User },
    ];

    const { wishlistProducts } = useContext(WishlistContext);
    const count = wishlistProducts?.length || 0;

    return (
        <div className="md:hidden fixed bottom-px left-1/2 -translate-x-1/2 z-50 w-full max-w-md">
            <div className="flex justify-around items-center rounded-t-3xl border border-gray-200 dark:border-zinc-700/60 bg-gray-100 dark:bg-[#0b1120] backdrop-blur-xl shadow-2xl py-3 px-2">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.title}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300
                                 ${isActive
                                    ? "bg-emerald-500/15 text-emerald-400 scale-105"
                                    : "text-zinc-400 hover:text-gray-700 dark:hover:text-white"
                                }`
                            }
                        >
                           
                            <div className="relative">
                                <Icon size={22} />

                                
                                {item.title === "Wishlist" && count > 0 && (
                                    <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white shadow-md">
                                        {count}
                                    </span>
                                )}
                            </div>

                            <span className="text-[11px] font-medium">
                                {item.title}
                            </span>
                        </NavLink>
                    );
                })}
            </div>
        </div>
    );
}