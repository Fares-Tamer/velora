import { createContext, useEffect, useState } from "react";


export const DarkModeContext = createContext()

import React from 'react'

export default function DarkModeContextProvider({ children }) {
    const [darkMode, setDarkMode] = useState(()=>{
        const storedDarkMode = localStorage.getItem('darkMode')
        return storedDarkMode ? JSON.parse(storedDarkMode) : false
    })
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('darkMode', darkMode)
    }, [darkMode])
    return <DarkModeContext.Provider value={{ darkMode, setDarkMode }}>
        {children}
    </DarkModeContext.Provider>
}
