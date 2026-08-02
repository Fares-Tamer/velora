import { ArrowLeft, House, SearchX } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0b1120] px-6 transition-colors duration-300">

            <div className="w-full max-w-2xl">

                <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-2xl p-10 text-center">

                    {/* Icon */}

                    <div className="mx-auto mb-8 w-24 h-24 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <SearchX className="w-12 h-12 text-emerald-500" />
                    </div>

                    {/* 404 */}

                    <h1 className="text-7xl md:text-8xl font-black bg-linear-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                        404
                    </h1>

                    <h2 className="mt-5 text-3xl font-bold text-slate-900 dark:text-white">
                        Page Not Found
                    </h2>

                    <p className="mt-4 text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg mx-auto">
                        Oops! The page you're looking for doesn't exist,
                        may have been moved, or the URL might be incorrect.
                    </p>

                    {/* Buttons */}

                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

                        <Link
                            to="/"
                            className="flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-emerald-500 to-emerald-600 px-6 py-3 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            <House className="w-5 h-5" />
                            Back Home
                        </Link>

                        <button
                            onClick={() => window.history.back()}
                            className="flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 px-6 py-3 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 cursor-pointer"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Go Back
                        </button>

                    </div>

                    {/* Bottom */}

                    <div className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-6">

                        <p className="text-sm text-slate-400">
                            Error Code:
                            <span className="font-semibold text-emerald-500 ml-2">
                                HTTP 404
                            </span>
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}