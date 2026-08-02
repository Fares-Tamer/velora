import { createContext, useEffect, useState } from "react";


export const CategoriesContext = createContext()

import React from 'react'
import { getAllCategories } from "../Services/categoriesAPI";

export default function CategoriesContextProvider({ children }) {
    const [categories, setAllCategories] = useState([])
    const showAllCategoris = async () => {
        const response = await getAllCategories();
        setAllCategories(response.data)
    }
    const value = {
        categories
    }

    useEffect(() => {
        showAllCategoris()
    }, [])

    return <CategoriesContext.Provider value={value}>
        {children}
    </CategoriesContext.Provider>
}
