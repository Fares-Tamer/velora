import axios from "axios";



export async function getUserOrdersAPI(cartOwner){
    const {data} = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${cartOwner}`
    )
    return data
}

export async function createCashOrderAPI(detailsOrder, cartOwner) {
    const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartOwner}`,
        {
            "shippingAddress": detailsOrder,
        },
        {
            headers: {
                token: localStorage.getItem("token"),
            },
        }
    );

    return data;
}