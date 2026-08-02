import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CircleAlert, Eye, EyeOff, LoaderCircle, LockKeyhole } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { schemaResetPassword } from '../SchemaValidation/resetPassword'
import { resetPasswordApi } from '../Services/authServices'
import toast from 'react-hot-toast'

export default function ResetPassword() {

    const [isLoading, setIsLoading] = useState(false)
    const [apiError, setApiError] = useState(null)
    const navigate = useNavigate()
    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            "email": "",
            "newPassword": "",
        },
        resolver: zodResolver(schemaResetPassword),
        mode: "onBlur"
    })
    const resetPassword = async (userData) => {
        setIsLoading(true);
        setApiError(null);

        try {
            const result = await resetPasswordApi(userData);

            localStorage.setItem("token", result.token);

            navigate("/login");
            toast.success("Reset Password Successfully")
        } catch (error) {
            setApiError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-100 flex items-center justify-center p-4 transition-colors duration-300">
            <div className="w-full max-w-md rounded-3xl border border-slate-200/70 bg-white p-8 shadow-2xl shadow-slate-900/10 dark:border-slate-800/60 dark:bg-[#111c3a] dark:shadow-black/30 relative overflow-hidden">
                <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl" />

                <div className="relative z-10">
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-400">
                        <LockKeyhole className="h-7 w-7" />
                    </div>

                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                            Create New Password
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                            Your new password must be different from your previous password.
                        </p>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit(resetPassword)}>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Email Address</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.626a2.25 2.25 0 0 1-2.43 0l-7.5-4.626A2.25 2.25 0 0 1 3.543 7V6.75" /></svg>
                                </span>
                                <input type="email" placeholder="ahmedmuttii4012@gmail.com" {...register("email")} className={`
    w-full pl-11 pr-4 py-3
    bg-slate-50 dark:bg-[#16224f]
    border
    rounded-2xl
    transition-all duration-200

    ${errors.email
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                                    }

    focus:outline-none
    focus:ring-2
    focus:ring-emerald-500/20
  `} />
                            </div>
                        </div>
                        {
                            errors.email && (
                                <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                                    <CircleAlert size={16} />
                                    <span>{errors.email.message}</span>
                                </div>
                            )
                        }


                        <div>
                            <label className="mb-2 block text-xs font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                New Password
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                                    <LockKeyhole className="h-5 w-5" />
                                </span>
                                <input
                                    type={'password'}
                                    {...register("newPassword")}
                                    placeholder="Enter a strong password"
                                    className={`w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-12 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-[#16224f] dark:text-slate-200 dark:placeholder:text-slate-500 ${errors.newPassword
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                                        }`}
                                />

                            </div>
                        </div>
                        {
                            errors.newPassword && (
                                <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                                    <CircleAlert size={16} />
                                    <span>{errors.newPassword.message}</span>
                                </div>
                            )
                        }





                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {isLoading ? (
                                <>
                                    <LoaderCircle className="h-5 w-5 animate-spin" />
                                    Resetting...
                                </>
                            ) : (
                                'Reset Password'
                            )}
                        </button>

                        {apiError ? (
                            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500 dark:text-red-400">
                                {apiError}
                            </div>
                        ) : null}
                    </form>

                    <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                        <Link to="/login" className="font-semibold text-emerald-500 transition-colors duration-300 hover:text-emerald-600 dark:text-emerald-400">
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
