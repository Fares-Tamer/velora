import { Sparkles, PackageOpen } from 'lucide-react'
import SearchBar from '../Components/SearchBar'
import FilterSidebar from '../Components/FilterSidebar'
import ProductCard from '../Components/ProductCard'
import ProductSkeleton from '../Components/ProductSkeleton'
import EmptyState from '../Components/EmptyState'
import LoadingState from '../Components/LoadingState'
import { useContext, useEffect, useState } from 'react'
import { getProductsAll } from '../Services/productsAPI'
import { ProductsContext } from '../Context/ProductsContext'

export default function Products() {
    const { allProducts } = useContext(ProductsContext)
    const [priceRange, setPriceRange] = useState(25000)
    const [sortBy, setSortBy] = useState("");
    const [filters, setFilters] = useState({
        search: "",
        sort: "",
        category: "",
    });

    let filteredProducts = [...allProducts];


    filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        product.price <= priceRange
    );

    if (filters.category) {
        filteredProducts = filteredProducts.filter(
            (product) =>
                product.category.name === filters.category
        );
    }

    filteredProducts.sort((a, b) => {
        if (filters.sort === "low to high")
            return a.price - b.price;

        if (filters.sort === "high to low")
            return b.price - a.price;

        return 0;
    });

    const clearFilters = () => {
        setFilters({
            search: "",
            sort: "",
            category: "",
        });
        setPriceRange(25000)
    }

    useEffect(() => {
        window.scrollTo({
            top: "0",
            behavior: "smooth"
        })
    }, [])

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 transition-colors duration-300 dark:bg-[#0b1120] dark:text-slate-100 sm:px-6 lg:px-8 lg:py-8 md:mt-15">
            <div className="mx-auto max-w-7xl">
                <section className="overflow-hidden rounded-4xl border border-slate-200/70 bg-white/70 p-6 shadow-[0_25px_90px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 sm:p-8 lg:p-10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                <Sparkles className="h-4 w-4" />
                                Curated collection
                            </div>
                            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                Discover Our Products
                            </h1>
                            <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-400">
                                Browse thousands of premium products crafted for comfort, performance, and timeless style.
                            </p>
                        </div>

                        <div className="w-full max-w-2xl lg:w-auto">
                            <SearchBar
                                filters={filters}
                                setFilters={setFilters}
                            />
                        </div>
                    </div>
                </section>

                <div className="mt-8 flex flex-col gap-8 lg:flex-row">
                    <FilterSidebar filters={filters}
                        setFilters={setFilters} setPriceRange={setPriceRange} priceRange={priceRange} clearFilters={clearFilters}/>

                    <main className="flex-1">
                        <div className="mb-6 flex items-center justify-between rounded-[1.75rem] border border-slate-200/70 bg-white/60 px-4 py-4 shadow-sm backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/60">
                            <div>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">Showing 24 premium items</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Polished for a modern shopping experience</p>
                            </div>
                            <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 sm:flex">
                                <PackageOpen className="h-4 w-4" />
                                Premium UI only
                            </div>
                        </div>

                        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {
                                allProducts.length === 0 ? <>
                                    <ProductSkeleton />
                                    <ProductSkeleton />
                                    <ProductSkeleton />
                                    <ProductSkeleton />
                                </> :
                                    filteredProducts.length === 0 ? <div className="col-span-4">
                                        <EmptyState clearFilters={clearFilters} />
                                    </div> :
                                        filteredProducts.map((product) => {
                                            return <ProductCard key={product._id} product={product} />

                                        })
                            }
                        </section>



                        


                    </main>
                </div>
            </div>
        </div>
    )
}
