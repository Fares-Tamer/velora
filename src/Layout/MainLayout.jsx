import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'
import MobileBottomNav from '../Components/MobileBottomNav'

export default function MainLayout() {
    return <>
        <Navbar />
        <div className='pt-18'>
            <Outlet />
        </div>
        <Footer />
        <MobileBottomNav />
    </>
}
