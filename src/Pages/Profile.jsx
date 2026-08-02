import React, { useContext, useEffect } from 'react'
import {
  BadgeCheck,
  Calendar,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  SquarePen,
  User,
} from 'lucide-react'
import { AuthContext } from '../Context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const infoCards = [
    { icon: ShieldCheck, title: 'Verified Account', value: 'Yes' },
    { icon: BadgeCheck, title: 'Secure Authentication', value: '2FA Enabled' },
  ]
  const navigate = useNavigate()

  const { userData, logout } = useContext(AuthContext)
  

  const firstChar = userData?.name?.[0]

  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth"
    })
  }, [])
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_30%)] px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10 dark:text-slate-100 dark:bg-[#0b1120] md:mt-16">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute bottom-8 right-8 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
        </div>

        <section className="w-full lg:w-[38%]">
          <div className="relative overflow-hidden rounded-4xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_80px_-30px_rgba(16,185,129,0.35)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_90px_-28px_rgba(16,185,129,0.45)] dark:border-white/10 dark:bg-slate-900/70">
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full border border-emerald-200 bg-white/80 p-2 text-emerald-600 transition hover:scale-105 hover:bg-emerald-50 dark:border-emerald-900/40 dark:bg-slate-800/80 dark:text-emerald-400"
              aria-label="Edit profile"
            >
              <SquarePen onClick={() => navigate('/profile/update-password')} className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 via-green-500 to-cyan-500 text-3xl font-semibold text-white shadow-lg shadow-emerald-500/30 sm:h-28 sm:w-28 sm:text-4xl">
                {firstChar}
              </div>

              <h2 className="text-2xl font-semibold tracking-tight">{userData.name}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{userData.email}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{userData.role}</p>

              <div className="mt-8 grid w-full gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-2">
                {infoCards.map(({ icon: Icon, title, value }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3 py-4 text-left shadow-sm dark:border-slate-700/70 dark:bg-slate-800/70"
                  >
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      {title}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="flex-1">
          <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_20px_80px_-35px_rgba(15,23,42,0.25)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/70 sm:p-8">
            <div className="border-b border-emerald-500/10 pb-6">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">My Account</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Manage your account information and preferences.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200/70 bg-linear-to-br from-emerald-50/80 via-white to-cyan-50/70 p-5 shadow-sm dark:border-slate-700/70 dark:from-emerald-950/30 dark:via-slate-900 dark:to-cyan-950/20 sm:p-6">
              <div className="mb-2">
                <h4 className="text-xl font-semibold tracking-tight">Update Password</h4>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Keep your personal details up to date with a polished experience.
                </p>
              </div>



              <div className='flex md:gap-3 flex-col md:flex-row'>

                <button
                  onClick={() => navigate('/profile/update-password')}
                  type="button"
                  className="mt-8 inline-flex items-center justify-center rounded-2xl bg-linear-to-r from-emerald-500 to-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 cursor-pointer"
                >
                  Reset Password
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-red-200/70 bg-linear-to-br from-red-50 via-rose-50 to-orange-50 p-5 shadow-sm dark:border-red-900/40 dark:from-red-950/40 dark:via-rose-950/30 dark:to-orange-950/20 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-red-500/10 p-3 text-red-600 dark:text-red-400">
                  <LogOut className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Danger Zone</h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    You can safely sign out from your account.
                  </p>
                </div>
              </div>

              <button
                onClick={() => { logout(), navigate('/login') }}
                type="button"
                className="mt-5 inline-flex items-center justify-center rounded-2xl bg-linear-to-r from-red-500 to-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/30"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
