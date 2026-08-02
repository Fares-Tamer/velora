import * as zod from 'zod'

export const schema = zod.object({
  name: zod.string().nonempty("Name is required").min(3, "Name must be at least 3 characters").max(50, "Name must be at most 50 characters"),

  email: zod.string().nonempty("Email is required").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email address"),

  password: zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character"),

  rePassword: zod.string().nonempty("Confirm Password is required"),

  phone: zod.string().min(11, "Phone must be at least 11 characters").nonempty("phone is required").regex(/^[0-9]{11}$/, "Invalid phone number")
}).refine((data) => data.password === data.rePassword, { path: ['rePassword'], message: 'Password and RePassword do not match' })