import axios from "axios";


export async function getWishlistProductsAPI() {
    const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}

export async function addTOWishlistAPI(productId) {
    const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        {
            productId: productId,
        }
        ,
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}


export async function removeFromWishlistAPI(productId) {
    const { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`
        ,
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}