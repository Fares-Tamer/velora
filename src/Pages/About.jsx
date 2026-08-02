import React, { useEffect, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  HeartHandshake,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  {
    icon: BadgeCheck,
    title: 'Premium Quality',
    description: 'Carefully selected products that combine elegance, durability, and everyday comfort.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick dispatch and seamless shipping so your order arrives when you need it.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    description: 'Protected transactions and trusted checkout flows for stress-free shopping.',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description: 'Friendly experts are always available to help, guide, and resolve concerns.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: 'Simple return options make every purchase feel confident and effortless.',
  },
  {
    icon: Sparkles,
    title: 'Trusted Brands',
    description: 'A curated collection from brands known for quality, design, and reliability.',
  },
]

const values = [
  {
    title: 'Innovation',
    description: 'We merge thoughtful design with modern technology to keep every experience fresh.',
    icon: Zap,
  },
  {
    title: 'Trust',
    description: 'Transparency, safety, and dependable service are at the heart of every interaction.',
    icon: ShieldCheck,
  },
  {
    title: 'Customer First',
    description: 'Every decision is made to feel intuitive, helpful, and genuinely rewarding.',
    icon: HeartHandshake,
  },
  {
    title: 'Quality',
    description: 'We believe exceptional products deserve an exceptional experience from start to finish.',
    icon: BadgeCheck,
  },
]

const stats = [
  { value: 10000, suffix: '+', label: 'Customers' },
  { value: 2000, suffix: '+', label: 'Products' },
  { value: 150, suffix: '+', label: 'Brands' },
  { value: 99, suffix: '%', label: 'Satisfaction' },
]

function AnimatedCounter({ value, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let animationFrame
    let startTime

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / 1400, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.floor(eased * value))

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate)
      }
    }

    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [value])

  return (
    <span className="text-4xl font-semibold text-slate-900 dark:text-white sm:text-5xl">
      {displayValue}
      {suffix}
    </span>
  )
}


export default function About() {
  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth"
    })
  }, [])
  return (
    <div className="min-h-screen dark:text-slate-100 dark:bg-slate-900">
      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ">
        <section className="grid items-center gap-10 rounded-4xl border border-white/60 bg-white/70 p-8 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-300">
              <Sparkles size={16} />
              About Velora
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Crafting Better Shopping Experiences
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Velora is a modern e-commerce platform designed around quality products, premium experiences, fast delivery, and lasting customer satisfaction.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600"
              >
                Explore Products <ArrowRight size={18} />
              </Link>
              <div className="rounded-full border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                Premium shopping, simplified.
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-emerald-500/20 bg-linear-to-br from-emerald-400/20 via-white/70 to-slate-100 p-6 shadow-inner dark:from-emerald-500/20 dark:via-slate-900/70 dark:to-slate-800">
            <div className="absolute inset-0 " />
            <div className="relative flex h-full min-h-80 flex-col justify-between rounded-3xl border border-white/60 bg-white/70 p-6 backdrop-blur dark:border-white/10 dark:bg-slate-900/70">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-300">Curated for modern living</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Every order feels elevated</p>
                </div>
                <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-600 dark:text-emerald-300">
                  <ShoppingBag size={24} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <div className="mb-2 inline-flex rounded-xl bg-emerald-500/15 p-2 text-emerald-600 dark:text-emerald-300">
                    <Truck size={18} />
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white">Fast dispatch</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">From checkout to doorstep in record time.</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <div className="mb-2 inline-flex rounded-xl bg-emerald-500/15 p-2 text-emerald-600 dark:text-emerald-300">
                    <ShieldCheck size={18} />
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white">Secure checkout</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Trusted payments for a calm, confident experience.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 rounded-4xl border border-white/60 bg-white/70 p-8 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">Our Story</p>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              Built for people who expect more from online shopping.
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
            <p>
              Velora began with a simple idea: modern shoppers deserve more than crowded marketplaces and generic product pages. We set out to create a refined destination where quality, design, and service feel just as elevated as the products themselves.
            </p>
            <p>
              Every detail, from the layout to the delivery promise, is shaped around clarity and confidence. That means thoughtful curation, smooth navigation, and a customer experience that feels effortless from discovery to delivery.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">Why Choose Velora</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              A premium experience in every interaction.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_15px_50px_-25px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_70px_-25px_rgba(16,185,129,0.35)] dark:border-white/10 dark:bg-slate-900/60"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-emerald-500/15 p-3 text-emerald-600 transition duration-300 group-hover:scale-105 dark:text-emerald-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
                  <div className="mt-6 h-1.5 w-14 rounded-full bg-linear-to-r from-emerald-500 to-emerald-300" />
                </div>
              )
            })}
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">Our Values</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="rounded-3xl border border-white/60 bg-white/70 p-6 text-center shadow-[0_15px_45px_-24px_rgba(15,23,42,0.3)] backdrop-blur dark:border-white/10 dark:bg-slate-900/60"
                >
                  <div className="mx-auto mb-4 inline-flex rounded-2xl bg-emerald-500/15 p-3 text-emerald-600 dark:text-emerald-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{value.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rounded-4xl border border-emerald-500/20 bg-linear-to-r from-emerald-500/10 via-white/80 to-emerald-400/15 p-8 shadow-[0_25px_70px_-30px_rgba(16,185,129,0.35)] backdrop-blur-xl dark:from-emerald-500/15 dark:via-slate-900/70 dark:to-emerald-400/10 lg:p-12">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[20px] border border-white/60 bg-white/70 p-6 text-center dark:border-white/10 dark:bg-slate-900/70">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-3 text-sm font-medium uppercase tracking-[0.25em] text-slate-600 dark:text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-4xl border border-white/60 bg-slate-900/95 p-8 text-center text-white shadow-[0_30px_90px_-30px_rgba(2,8,23,0.75)] dark:border-white/10 lg:p-12">
          <div className="mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-semibold sm:text-4xl">Ready to explore our products?</h2>
            <p className="text-lg leading-8 text-slate-300">
              Discover a collection built for comfort, style, and confidence, all wrapped in a delightful shopping experience.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
