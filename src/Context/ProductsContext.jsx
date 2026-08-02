import { createContext, useEffect, useState } from "react";
import { getProductsAll } from "../Services/productsAPI";


export const ProductsContext = createContext();

export default function ProductsContextProvider({ children }) {
    const [allProducts, setAllProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [apiError, setApiError] = useState(null);

    const showAllProducts = async () => {
        try {
            setIsLoading(true);

            const response = await getProductsAll();
            
            setAllProducts(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        showAllProducts();
    }, []);

    return (
        <ProductsContext.Provider
            value={{
                allProducts,
                isLoading,
            }}
        >
            {children}
        </ProductsContext.Provider>
    );
}