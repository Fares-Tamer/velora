import * as zod from 'zod'

export const OrderSchema = zod.object({
    details:zod.string().nonempty("Please provide the address details; this is required."),
    city:zod.string().nonempty("Please enter your City").min(3).max(20),
    phone: zod.string().min(11, "Phone must be at least 11 characters").nonempty("phone is required").regex(/^[0-9]{11}$/, "Invalid phone number")
})