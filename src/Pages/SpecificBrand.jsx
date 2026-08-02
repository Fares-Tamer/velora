import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ProductsContext } from '../Context/ProductsContext'
import ProductCard from '../Components/ProductCard'
import EmptyState from '../Components/EmptyState'
import ProductSkeleton from '../Components/ProductSkeleton'
import EmptyProduct from '../Components/EmptyProduct'

export default function SpecificBrands() {
    const { id } = useParams()
    const { allProducts } = useContext(ProductsContext)
    const filteredProducts = allProducts.filter((product) => {
        return product.category._id === id;
    });
    useEffect(() => {
        window.scrollTo({
            top: "0",
            behavior: "smooth"
        })
    }, []) 
    return <>
        <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 transition-colors duration-300 dark:bg-[#0b1120] dark:text-slate-100 sm:px-6 lg:px-8 lg:py-8 md:mt-15">
            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 max-w-7xl mx-auto md:mt-16 dark:bg-[#0b1120]">
                {
                    filteredProducts.length === 0 ? <div className="mt-8 md:mt-16 w-full">
                        <EmptyProduct/>
                    </div> :
                        filteredProducts.map((product) => {
                            return <ProductCard key={product.id} product={product} />

                        })
                }
            </section>
        </div>
    </>
}
