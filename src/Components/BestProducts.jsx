import { Heart, Star } from 'lucide-react'
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ProductsContext } from '../Context/ProductsContext'
import Products from '../Pages/Products'
import ProductsHome from './ProductsHome'



export default function BestProducts() {
    const { allProducts } = useContext(ProductsContext)
    const bestProducts = allProducts.slice(0, 4)
    const navigate = useNavigate()
    return (
        <section className="bg-white px-6 py-16 transition-colors duration-300 dark:bg-[#0b1120] sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Curated Picks</p>
                        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                            Best Sellers
                        </h2>
                    </div>
                    <Link
                        to="/products"
                        className="hidden md:block text-sm font-medium text-zinc-600 transition-colors duration-300 hover:text-emerald-500 dark:text-zinc-400"
                    >
                        View all products →
                    </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {bestProducts.map((product) => (
                        <ProductsHome product={product} key={product._id} />
                    ))}
                </div>
                <Link
                    to="/products"
                    className="text-md font-medium text-zinc-600 transition-colors duration-300 hover:text-emerald-500 dark:text-zinc-400 text-center mt-6 block md:hidden"
                >
                    View all products →
                </Link>
            </div>
        </section>
    )
}
