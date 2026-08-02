import React from 'react'
import Home from './Pages/Home'
import DarkModeContextProvider from './Context/DarkModeContext'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './Pages/Register'
import Login from './Pages/Login'
import ForgetPassword from './Pages/ForgetPassword'
import VerifyResetCode from './Pages/VerifyResetCode'
import ResetPassword from './Pages/ResetPassword'
import { Toaster } from 'react-hot-toast'
import { ProtectedRoute } from './Layout/ProtectedRoute'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'
import Profile from './Pages/Profile'
import CheckOut from './Pages/CheckOut'
import { PublicRoute } from './Layout/PublicRoute'
import MainLayout from './Layout/MainLayout'
import AuthLayout from './Layout/AuthLayout'
import NotFound from './Pages/NotFound'
import Products from './Pages/Products'
import Categories from './Pages/Categories'
import Brands from './Pages/Brands'
import ProductsContextProvider from './Context/ProductsContext'
import AuthContextProvider from './Context/AuthContext'
import UpdatePassword from './Pages/UpdatePassword'
import SpecificProducts from './Pages/SpecificProducts'
import CategoriesContextProvider from './Context/CategoriesContext'
import SpecificCategories from './Pages/SpecificCategories'
import BrandsContextProvider from './Context/BrandsContext'
import SpecificBrands from './Pages/SpecificBrand'
import WishlistContextProvider from './Context/WishlistContext'
import CartContextProvider from './Context/CartContext'
import Orders from './Pages/Orders'
import About from './Pages/About'
import Contact from './Pages/Contact'

export default function App() {

  return (
    <AuthContextProvider>
      <DarkModeContextProvider>
        <ProductsContextProvider>
          <WishlistContextProvider>
            <CartContextProvider>
              <CategoriesContextProvider>
                <BrandsContextProvider>

                  <BrowserRouter>
                    <Routes>

                      <Route element={<MainLayout />}>
                        <Route path='/' element={<Home />} />
                        <Route path='/products' element={<Products />} />
                        <Route path='/categories' element={<Categories />} />
                        <Route path='/brands' element={<Brands />} />
                        <Route path='/about' element={<About />} />
                        <Route path='/contact' element={<Contact />} />
                        <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                        <Route path='/Wishlist' element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
                        <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                        <Route path='/products/:id' element={<SpecificProducts />} />
                        <Route path='/categories/:id' element={<SpecificCategories />} />
                        <Route path='/brands/:id' element={<SpecificBrands />} />
                        <Route path='/profile/update-password' element={<ProtectedRoute><UpdatePassword /></ProtectedRoute>} />
                        <Route path='/checkout' element={<ProtectedRoute><CheckOut /></ProtectedRoute>} />
                        <Route path='/orders' element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                      </Route>

                      <Route path="*" element={<NotFound />} />

                      <Route element={<AuthLayout />}>
                        <Route path='/register' element={<PublicRoute><Register /></PublicRoute>} />
                        <Route path='/login' element={<PublicRoute><Login /></PublicRoute>} />
                        <Route path='/forget-password' element={<PublicRoute><ForgetPassword /></PublicRoute>} />
                        <Route path='/verify-reset-code' element={<PublicRoute><VerifyResetCode /></PublicRoute>} />
                        <Route path='/reset-password' element={<PublicRoute><ResetPassword /></PublicRoute>} />
                      </Route>

                    </Routes>
                  </BrowserRouter>
                  <Toaster
                    position="top-center"
                    reverseOrder={true}
                  />
                </BrandsContextProvider>
              </CategoriesContextProvider>
            </CartContextProvider>
          </WishlistContextProvider>
        </ProductsContextProvider>
      </DarkModeContextProvider>
    </AuthContextProvider>


  )
}
