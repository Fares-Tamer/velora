import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addCartItemAPI, clearCartAPI, getCartItemsAPI, removeFromCartAPI, updateQuantityAPI } from "../Services/CartServices";

export const CartContext = createContext()



export default function CartContextProvider({ children }) {
    const [CartItems, setCartItems] = useState([])
    const [loadingAction, setLoadingAction] = useState({
        productId: null,
        action: null,
    });
    const [totalCartPrice, setTotalCartPrice] = useState(0)
    const [loadingProductId, setLoadingProductId] = useState(null);
    const [cartID, setCartID] = useState(null)
    const [cartOwner, setCartOwner] = useState(null)
    const [pageLoading, setPageLoading] = useState(false);
    const grandTotal = Number(totalCartPrice) + 12 + 9 - 30
    const getCartItems = async () => {
        try {
            setPageLoading(true);

            const response = await getCartItemsAPI();

            if (response.status === "success") {
                setCartItems(response.data.products);
                setTotalCartPrice(response.data.totalCartPrice)
                setCartID(response.cartId)
                setCartOwner(response.data.cartOwner)
            }
            if (response.data.cartOwner) {
                localStorage.setItem("cartOwner", response.data.cartOwner);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setPageLoading(false);
        }
    };


    const addToCart = async (productId) => {
        setLoadingAction({
            productId: productId,
            action: 'adding'
        })
        try {
            const response = await addCartItemAPI(productId);
            setLoadingProductId(productId);
            if (response.status === "success") {
                await getCartItems();
                toast.success("Added to cart ❤️");
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingAction({
                productId: null,
                action: null,
            })
        }
    };

    const removeFromCart = async (productId) => {
        setLoadingAction({
            productId: productId,
            action: 'remove'
        })
        try {
            const response = await removeFromCartAPI(productId);

            if (response.status === "success") {
                setCartItems(response.data.products);
                setTotalCartPrice(response.data.totalCartPrice);
                toast.success("Removed from cart");
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingAction({
                productId: null,
                action: null,
            })
        }
    };

    const clearCart = async () => {
        try {
            const response = await clearCartAPI()
            if (response.status === 'success') {
                setCartItems([]);
                await getCartItems();
                toast.success(`${response.message}`)
                window.scrollTo({
                    top: "0",
                    behavior: "smooth"
                })
            }
        } catch (error) {
            console.log(error)
        }
    }


    const toggleCart = (product, isInCart) => {
        if (isInCart) {
            removeFromCart(product._id);
        } else {
            addToCart(product);
        }
    };

    const updateQuantity = async (productId, count, action) => {
        setLoadingAction({
            productId,
            action,
        });

        try {
            const response = await updateQuantityAPI(productId, count);

            if (response.status === "success") {
                setCartItems(response.data.products);
                setTotalCartPrice(response.data.totalCartPrice);
                toast.success(response.message);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingAction({
                productId: null,
                action: null,
            });
        }
    };

    useEffect(() => {
        if (localStorage.getItem("token")) {
            getCartItems();
        }
    }, []);


    const value = {
        CartItems,
        loadingAction,
        totalCartPrice,
        grandTotal,
        pageLoading,
        loadingProductId,
        cartID,
        cartOwner,
        updateQuantity,
        toggleCart,
        getCartItems,
        removeFromCart,
        clearCart,
    }
    return <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>
}
