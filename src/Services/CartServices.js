import axios from "axios";


export async function getCartItemsAPI() {
    const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v2/cart",
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}


export async function addCartItemAPI(productId) {
    const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
            productId: productId
        },
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}


export async function removeFromCartAPI(productId) {
    const { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`
        ,
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}

export async function clearCartAPI() {
    const { data } = await axios.delete(
        "https://ecommerce.routemisr.com/api/v2/cart",
        {
            headers: {
                token: localStorage.getItem('token')
            }
        }
    )
    return data
}

export async function updateQuantityAPI(productId, count) {
    const { data } = await axios.put(
        `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
        {
            count,
        },
        {
            headers: {
                token: localStorage.getItem("token"),
            },
        }
    );

    return data;
}