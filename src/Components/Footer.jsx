import { ArrowRight } from 'lucide-react';
import React from 'react'
import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer({
  brandName = 'Velora',
  description = 'Premium shopping experience with carefully selected products and seamless online purchasing.',
  newsletterTitle = 'Stay Updated',
  newsletterDescription = 'Get first access to new arrivals, limited drops, and exclusive offers.',
}) {
  const currentYear = new Date().getFullYear()

  const quickLinks = ['Products', 'Categories', 'Brands', 'Wishlist', 'Cart']
  const supportLinks = ['Help Center', 'Shipping', 'Returns', 'Privacy Policy', 'Terms & Conditions']
  const bottomLinks = ['Privacy', 'Terms', 'Cookies']
  const socialLinks = [
    { icon: FaFacebook, label: 'Facebook' },
    { icon: FaInstagram, label: 'Instagram' },
    { icon: FaXTwitter, label: 'X' },
    { icon: FaGithub, label: 'GitHub' },
  ]

  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-700 transition-colors duration-300 dark:border-zinc-800 dark:bg-[#0b1120] dark:text-zinc-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-lg font-semibold text-emerald-500 shadow-sm">
                V
              </div>
              <span className="text-xl font-semibold tracking-tight text-zinc-900 transition-colors duration-300 dark:text-white">
                <span className="text-emerald-500">V</span>
                {brandName.slice(1)}
              </span>
            </div>

            <p className="max-w-sm text-sm leading-7 text-zinc-600 transition-colors duration-300 dark:text-zinc-400">
              {description}
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:bg-emerald-500 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group relative inline-flex items-center transition-colors duration-300 hover:text-emerald-500"
                  >
                    <span className="relative after:absolute after:bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-emerald-500 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      {link}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-900 dark:text-white">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group relative inline-flex items-center transition-colors duration-300 hover:text-emerald-500"
                  >
                    <span className="relative after:absolute after:bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-emerald-500 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      {link}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-900 dark:text-white">
              Newsletter
            </h3>
            <p className="mb-5 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              {newsletterDescription}
            </p>
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3 shadow-sm transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/80">
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-slate-950 dark:text-zinc-200"
                />
                <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20">
                  Subscribe
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button> 
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 mb-12 md:mb-0 border-t border-zinc-200 pt-8 transition-colors duration-300 dark:border-zinc-800">
          <div className="flex flex-col gap-4 text-sm text-zinc-500 dark:text-zinc-400 md:flex-row md:items-center md:justify-between">
            <div className=" space-y-1">
              <p>
                © {currentYear} {brandName}. Built with React, Tailwind CSS and ❤️.
              </p>
            </div> 

            <div className="flex flex-wrap gap-4">
              {bottomLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="group relative transition-colors duration-300 hover:text-emerald-500"
                >
                  <span className="relative after:absolute after:bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-emerald-500 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                    {link}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
