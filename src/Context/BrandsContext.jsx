import { createContext, useEffect, useState } from "react";


import React from 'react'
import { getAllBrands } from "../Services/categoriesAPI";

export const BrandsContext = createContext()
export default function BrandsContextProvider({ children }) {
    const [brands, setAllBrands] = useState([])
    const showAllBrands = async () => {
        const response = await getAllBrands();
        setAllBrands(response.data)
    }
    const value = {
        brands
    }

    useEffect(() => {
        showAllBrands()
    }, [])

    return <BrandsContext.Provider value={value}>
        {children}
    </BrandsContext.Provider>
}
