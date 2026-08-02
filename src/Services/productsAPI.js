import axios from "axios";


export async function getProductsAll() {
    const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/products")
    return data
}

export async function getSpecificProduct(id) {
    const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
    )
    return data
}