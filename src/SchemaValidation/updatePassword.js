

import * as zod from 'zod'

export const schemaUpdatePassword = zod.object({
    currentPassword: zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character"),

    password: zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character"),

    rePassword: zod.string().nonempty("Confirm Password is required"),

}).refine((data) => data.password === data.rePassword, { path: ['rePassword'], message: 'Password and RePassword do not match' })