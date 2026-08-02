import axios from "axios";

export async function registerUserApi(userData) {
    const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        userData
    );

    return data;
}

export async function signInUserApi(userData) {
    const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        userData
    );
    // console.log(data)
    return data;
}

export async function forgetPasswordApi(email) {
    const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        email
    );
    return data;
}

export async function verifyResetCodeApi(code) {
    const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        code
    )
    console.log(data)
    return data;
}

export async function resetPasswordApi(userData) {
    const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        userData,
    )
    console.log(data)
    return data
}

export async function updatePasswordApi(newPassword) {
    const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
        newPassword,
        {
            headers: {
                token: localStorage.getItem("token"),
            },
        }
    )
    return data
}

export async function updateProfileApi(newUserData) {
    const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/updateMe/",
        newUserData,
        {
            headers: {
                token: localStorage.getItem("token"),
            },
        }
    )
    return data
}
