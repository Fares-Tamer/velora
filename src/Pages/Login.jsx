import { zodResolver } from '@hookform/resolvers/zod'
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { schemaLogin } from '../SchemaValidation/loginSchema'
import { CircleAlert } from 'lucide-react'
import { signInUserApi } from '../Services/authServices'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null);
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      "email": "",
      "password": "",
    },
    resolver: zodResolver(schemaLogin),
    mode: "onBlur",
  })

  const signIn = async (userData) => {
    setIsLoading(true);
    setApiError(null);

    try {
      const result = await signInUserApi(userData);

      login(result.token, result.user)

      navigate("/");
      toast.success("login successfully")
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return <>
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1329] text-slate-800 dark:text-slate-100 flex items-center justify-center p-4 transition-colors duration-300">

      <div className="w-full max-w-md bg-white dark:bg-[#111c3a] rounded-3xl shadow-xl dark:shadow-2xl border border-slate-100 dark:border-slate-800/50 p-8 relative overflow-hidden backdrop-blur-sm">


        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>


        <div className="mb-8 text-center relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight bg-linear-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Sign in to continue your premium shopping experience
          </p>
        </div>


        <form onSubmit={handleSubmit(signIn)} className="space-y-5 relative z-10">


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
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Password</label>

              <button onClick={() => navigate('/forget-password')} type="button" className="text-xs font-bold text-emerald-500 dark:text-emerald-400 hover:underline bg-transparent border-none p-0 cursor-pointer focus:outline-none">
                Forgot Password?
              </button>
            </div>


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


          <button
            disabled={isLoading}
            type="submit"
            className="w-full h-12 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {
              isLoading ? (
                <>
                  <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>

                  Login...
                </>
              ) : (
                "Login"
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
          Don't have an account?
          <a href="/register" className="text-emerald-500 dark:text-emerald-400 font-bold hover:underline ml-1">Sign Up</a>
        </div>

      </div>
    </div>
  </>
}

