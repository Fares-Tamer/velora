import React, { useContext, useEffect, useState } from 'react'
import { CircleAlert, Lock, ShieldCheck } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { schemaUpdatePassword } from '../SchemaValidation/updatePassword'
import { updatePasswordApi } from '../Services/authServices'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AuthContext } from '../Context/AuthContext'

export default function UpdatePassword() {
    const [isLoading, setIsLoading] = useState(false)
    const [apiError, setApiError] = useState(null)
    const { logout } = useContext(AuthContext)
    const navigate = useNavigate
    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            "currentPassword": "",
            "password": "",
            "rePassword": ""
        },
        resolver: zodResolver(schemaUpdatePassword),
        mode: "onBlur"
    })

    const updatePassword = async (userData) => {
        setIsLoading(true);
        setApiError(null);

        try {
            await updatePasswordApi(userData);

            toast.success(
                "Password updated successfully. Please sign in again."
            );

            logout();

            navigate("/login");
        } catch (error) {
            setApiError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(()=>{
        window.scrollTo({
            top:"0",
            behavior:"smooth"
        })
    },[])

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_30%)] px-4 py-8 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:bg-[#0b1120] dark:text-slate-100 md:mt-16">
            <div className="mx-auto flex max-w-5xl items-center justify-center">
                <div className="w-full max-w-2xl rounded-4xl border border-white/80 bg-white/80 p-6 shadow-[0_24px_90px_-35px_rgba(16,185,129,0.35)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/75 sm:p-8 lg:p-10">
                    <div className="mb-8 flex items-center gap-4">
                        <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight">Update Password</h1>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                Secure your account with a fresh password and a smooth experience.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(updatePassword)} className="space-y-4">
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Current Password</span>
                            <div className="flex items-center rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800/80">
                                <Lock className="mr-3 h-4 w-4 text-slate-400" />
                                <input
                                    type="password"
                                    {...register("currentPassword")}
                                    className={`w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-slate-100 ${errors.currentPassword
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                                        }`}
                                    placeholder="Enter your current password"
                                />
                            </div>
                        </label>
                        {
                            errors.currentPassword && (
                                <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                                    <CircleAlert size={16} />
                                    <span>{errors.currentPassword.message}</span>
                                </div>
                            )
                        }

                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Password</span>
                            <div className="flex items-center rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800/80">
                                <Lock className="mr-3 h-4 w-4 text-slate-400" />
                                <input
                                    type="password"
                                    {...register('password')}
                                    className={`w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-slate-100 ${errors.password
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                                        }`}
                                    placeholder="Enter a new password"
                                />
                            </div>
                        </label>
                        {
                            errors.password && (
                                <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                                    <CircleAlert size={16} />
                                    <span>{errors.password.message}</span>
                                </div>
                            )
                        }

                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Re-Password</span>
                            <div className="flex items-center rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800/80">
                                <Lock className="mr-3 h-4 w-4 text-slate-400" />
                                <input
                                    type="password"
                                    {...register("rePassword")}
                                    className={`w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-slate-100 ${errors.rePassword
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                                        }`}
                                    placeholder="Repeat your new password"
                                />
                            </div>
                        </label>
                        {
                            errors.rePassword && (
                                <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                                    <CircleAlert size={16} />
                                    <span>{errors.rePassword.message}</span>
                                </div>
                            )
                        }

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="mt-6 inline-flex items-center justify-center rounded-2xl bg-linear-to-r from-emerald-500 to-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {
                                    isLoading ? (
                                        <>
                                            <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>

                                            Update Password...
                                        </>
                                    ) : (
                                        "Update Password"
                                    )
                                }
                            </button>
                        </div>
                        {
                            apiError && (
                                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3">
                                    <CircleAlert className="w-5 h-5 text-red-400 shrink-0" />

                                    <p className="text-sm text-red-400 font-medium">
                                        {apiError}
                                    </p>
                                </div>
                            )
                        }
                    </form>
                </div>
            </div>
        </div>
    )
}
