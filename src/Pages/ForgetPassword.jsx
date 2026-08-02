import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CircleAlert, LoaderCircle, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { schemaForgetPassword } from '../SchemaValidation/forgetPassword'
import { forgetPasswordApi } from '../Services/authServices'
import toast from 'react-hot-toast'

export default function ForgetPassword() {

    const [isLoading, setIsLoading] = useState(false)
    const [apiError, setApiError] = useState(null)
    const navigate = useNavigate()


    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            'email': ''
        },
        resolver: zodResolver(schemaForgetPassword)
    })


    const forgetPassword = async (email) => {
        setIsLoading(true);
        setApiError(null);

        try {
            const result = await forgetPasswordApi(email);
            navigate("/verify-reset-code");
            toast.success("send code on email successfully")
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
                        <Mail className="h-7 w-7" />
                    </div>

                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                            Forgot Password?
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                            Enter your email address and we&apos;ll send you a verification code.
                        </p>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit(forgetPassword)}>
                        <div>
                            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                                    <Mail className="h-5 w-5" />
                                </span>
                                <input
                                    type="email"
                                    {...register("email")}
                                    placeholder="you@example.com"
                                    className={`w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all duration-300 
                                        ${errors.password
                                            ? "border-red-500 focus:border-red-500"
                                            : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                                        }placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-[#16224f] dark:text-slate-200 dark:placeholder:text-slate-500`}
                                />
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
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {isLoading ? (
                                <>
                                    <LoaderCircle className="h-5 w-5 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                'Send Verification Code'
                            )}
                        </button>

                        {apiError ? (
                            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500 dark:text-red-400">
                                {apiError}
                            </div>
                        ) : null}
                    </form>

                    <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                        Remember your password?{' '}
                        <Link to="/login" className="font-semibold text-emerald-500 transition-colors duration-300 hover:text-emerald-600 dark:text-emerald-400">
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
