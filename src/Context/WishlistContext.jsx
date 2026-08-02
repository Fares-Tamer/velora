import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
    getWishlistProductsAPI,
    addTOWishlistAPI,
    removeFromWishlistAPI,
} from "../Services/WishlistAPI";

export const WishlistContext = createContext();

export default function WishlistContextProvider({ children }) {
    const [wishlistProducts, setWishlistProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    

    const getWishlistProducts = async () => {
        try {
            setIsLoading(true);

            const response = await getWishlistProductsAPI();

            if (response.status === "success") {
                setWishlistProducts(response.data);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    const addToWishlist = async (product) => {
        try {

            setWishlistProducts((prev) => [...prev, product]);
            toast.success("Added to wishlist ❤️");

            const response = await addTOWishlistAPI(product._id);

            if (response.message === "success") {

                await getWishlistProducts();
            }
        } catch (error) {
            console.log(error);

            await getWishlistProducts();
        }
    };


    const removeFromWishlist = async (productId) => {
        try {

            setWishlistProducts((prev) => prev.filter(item => item._id !== productId && item.id !== productId));
            toast.success("Removed from wishlist");

            const response = await removeFromWishlistAPI(productId);
            
            if (response.message === "success") {

                await getWishlistProducts();

            }
        } catch (error) {
            console.log(error);
            await getWishlistProducts();
        }
    };

    
    const toggleWishlist = (product, isInWishlist) => {
        if (isInWishlist) {
            removeFromWishlist(product._id);
        } else {
            addToWishlist(product);
        }
    };

    useEffect(() => {
        if (localStorage.getItem("token")) {
            getWishlistProducts();
        }
    }, []);
    

    return (
        <WishlistContext.Provider
            value={{
                wishlistProducts,
                isLoading,
                getWishlistProducts,
                addToWishlist,
                removeFromWishlist,
                toggleWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}