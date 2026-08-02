import React, { useEffect } from 'react'
import heroImage from '../assets/hero.png'
import MainHome from '../Components/MainHome'
import MainCategory from '../Components/MainCategory'
import BestProducts from '../Components/BestProducts'
import BestBrands from '../Components/BestBrands'
import WhyChooseVelora from '../Components/WhyChooseVelora'
export default function Home() {
  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth"
    })
  }, [])
  return <>

    <div className='min-h-screen dark:bg-[#0b1120] dark:text-white overflow-hidden'>
      <MainHome />
      <MainCategory />
      <BestProducts />
      <BestBrands />
      <WhyChooseVelora />
    </div>



  </>
}
