import axios from "axios";


export async function getAllCategories() {
    const {data} = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/categories"
    )
    return data
}

export async function getAllBrands() {
    const {data} = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands"
    )
    return data
}
