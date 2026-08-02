import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LoaderCircle, ShieldCheck } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { verifyResetCodeApi } from '../Services/authServices'
import toast from 'react-hot-toast'

export default function VerifyResetCode() {
  
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null)
  const navigate = useNavigate()

  const {handleSubmit , register , formState :{errors}} = useForm({
    defaultValues:{
        "resetCode":""
    }
  })

  const verifyResetCode= async(code)=>{
    setIsLoading(true);
    setApiError(null);

    try {
      const result = await verifyResetCodeApi(code);
      navigate("/reset-password");
      toast.success("Success")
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
            <ShieldCheck className="h-7 w-7" />
          </div>

          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Verify Code
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Enter the 6-digit verification code sent to your email.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(verifyResetCode)}>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Verification Code
              </label>
              <input
                type="text"
                {...register("resetCode")}
                maxLength={6}
                inputMode="numeric"
                placeholder="123456"
                className="mx-auto block w-full max-w-56 rounded-2xl border border-slate-200 bg-slate-50 py-4 text-center text-2xl font-semibold tracking-[0.45em] text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-[#16224f] dark:text-slate-200 dark:placeholder:text-slate-500"
              />
              
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <LoaderCircle className="h-5 w-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Code'
              )}
            </button>

            {apiError ? (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500 dark:text-red-400">
                {apiError}
              </div>
            ) : null}
          </form>

          <div className="mt-6 space-y-2 text-center text-sm text-slate-500 dark:text-slate-400">
            <p>
              Didn&apos;t receive a code?{' '}
              <button type="button" className="font-semibold text-emerald-500 transition-colors duration-300 hover:text-emerald-600 dark:text-emerald-400">
                Resend Code
              </button>
            </p>
            <p>
              <Link to="/login" className="font-semibold text-emerald-500 transition-colors duration-300 hover:text-emerald-600 dark:text-emerald-400">
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
