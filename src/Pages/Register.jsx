import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as zod from 'zod'
import { schema } from '../SchemaValidation/registerSchema'
import { registerUserApi } from '../Services/authServices'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AuthContext } from '../Context/AuthContext'



export default function Register() {


  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null)
  const {login} = useContext(AuthContext)
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      "name": "",
      "email": "",
      "password": "",
      "rePassword": "",
      "phone": ""
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
  })

  const registerSubmit = async (userData) => {
    setIsLoading(true);
    setApiError(null);

    try {
      const result = await registerUserApi(userData);

      login(result.token , result.user)
      navigate("/");
      toast.success("register successfully")
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return <>
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1329] text-slate-800 dark:text-slate-100 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-[#111c3a] rounded-3xl shadow-xl dark:shadow-2xl border border-slate-100 dark:border-slate-800/50 p-8 relative overflow-hidden backdrop-blur-sm">

        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mb-8 text-center relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight bg-linear-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Join us and start your premium shopping journey
          </p>
        </div>

        <form onSubmit={handleSubmit(registerSubmit)} className="space-y-5 relative z-10">

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Full Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
              </span>
              <input
                {...register("name")}
                placeholder='Ahmed Abd Al-Muti'
                className={`
    w-full pl-11 pr-4 py-3
    bg-slate-50 dark:bg-[#16224f]
    border
    rounded-2xl
    transition-all duration-200

    ${errors.name
                    ? "border-red-500 focus:border-red-500"
                    : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 dark:focus:border-emerald-400"
                  }

    focus:outline-none
    focus:ring-2
    focus:ring-emerald-500/20
  `}
              />
            </div>
          </div>
          {
            errors.name && (
              <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                <CircleAlert size={16} />
                <span>{errors.name.message}</span>
              </div>
            )
          }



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
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
              </span>
              <input type="password" placeholder="••••••••" {...register("password")} className={`
    w-full pl-11 pr-4 py-3
    bg-slate-50 dark:bg-[#16224f]
    border
    rounded-2xl
    transition-all duration-200

    ${errors.password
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
            errors.password && (
              <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                <CircleAlert size={16} />
                <span>{errors.password.message}</span>
              </div>
            )
          }



          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Confirm Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.249-8.25-3.286Zm0 0v1.5" /></svg>
              </span>
              <input type="password" placeholder="••••••••" {...register("rePassword")} className={`
    w-full pl-11 pr-4 py-3
    bg-slate-50 dark:bg-[#16224f]
    border
    rounded-2xl
    transition-all duration-200

    ${errors.rePassword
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
            errors.rePassword && (
              <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                <CircleAlert size={16} />
                <span>{errors.rePassword.message}</span>
              </div>
            )
          }


          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Phone Number</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>
              </span>
              <input type="tel" placeholder="01010700701" {...register("phone")} className={`
    w-full pl-11 pr-4 py-3
    bg-slate-50 dark:bg-[#16224f]
    border
    rounded-2xl
    transition-all duration-200

    ${errors.phone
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
            errors.phone && (
              <div className="mt-0.5 flex items-center gap-2 text-red-500 text-sm">
                <CircleAlert size={16} />
                <span>{errors.phone.message}</span>
              </div>
            )
          }




          <button
            disabled={isLoading}
            type="submit"
            className="w-full h-12 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {
              isLoading ? (
                <>
                  <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>

                  Creating Account...
                </>
              ) : (
                "Create Account"
              )
            }
          </button>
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

        <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400 relative z-10">
          Already have an account?
          <a href="/login" className="text-emerald-500 dark:text-emerald-400 font-bold hover:underline ml-1">Sign In</a>
        </div>

      </div>
    </div>

  </>
}

