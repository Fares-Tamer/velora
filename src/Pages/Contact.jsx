import React, { useEffect, useState } from 'react'
import {
  ArrowRight,
  Clock3,
  Globe2,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircleMore,
  Phone,
  Send,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const contactDetails = [
  {
    icon: MapPin,
    title: 'Office Address',
    value: '1208 Market Street, Suite 500, San Francisco, CA',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'hello@velora.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+1 (415) 555-0147',
  },
  {
    icon: Clock3,
    title: 'Business Hours',
    value: 'Mon – Fri: 8am – 8pm • Sat – Sun: 10am – 6pm',
  },
]

const faqItems = [
  {
    icon: Truck,
    title: 'How long does shipping take?',
    description: 'Most orders arrive within 2–5 business days depending on your location.',
  },
  {
    icon: ShieldCheck,
    title: 'Can I return products?',
    description: 'Yes, we offer easy returns within 30 days for eligible items in original condition.',
  },
  {
    icon: HelpCircle,
    title: 'How can I track my order?',
    description: 'You will receive a tracking link as soon as your package is dispatched.',
  },
]

const socialLinks = [
  { icon: MessageCircleMore, label: 'Instagram' },
  { icon: Globe2, label: 'Facebook' },
  { icon: MessageCircleMore, label: 'Twitter' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (submitted) setSubmitted(false)
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Please enter your full name.'
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim()) newErrors.subject = 'Please add a subject.'
    if (!formData.message.trim()) newErrors.message = 'Please share your message.'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    } else {
      setSubmitted(false)
    }
  }

  useEffect(() => {
    window.scrollTo({
      top: "0",
      behavior: "smooth"
    })
  }, [])
  return (
    <div className="min-h-screen  px-4 py-16 text-slate-800 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100 sm:px-6 lg:px-8 lg:py-24">
      <main className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="rounded-4xl border border-white/60 bg-white/70 p-8 text-center shadow-[0_25px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 lg:p-12">
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-300">
              <Mail size={16} />
              Contact Velora
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Contact Us
            </h1>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              Have questions? We would love to hear from you and help make your shopping experience feel effortless.
            </p>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-4xl border border-white/60 bg-white/70 p-8 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 lg:p-10">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">Contact Information</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                  Talk to our team
                </h2>
              </div>

              <div className="space-y-4">
                {contactDetails.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="flex gap-4 rounded-[20px] border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                        <p className="mt-1 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">Stay connected</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={link.label}
                        href="#"
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-white dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
                      >
                        <Icon size={16} />
                        {link.label}
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-4xl border border-white/60 bg-white/70 p-8 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 lg:p-10">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">Send a message</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                  We are here to help
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border bg-slate-50/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:bg-slate-800/70 ${errors.name ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}
                      placeholder="Alex Morgan"
                    />
                    {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border bg-slate-50/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:bg-slate-800/70 ${errors.email ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}
                      placeholder="alex@email.com"
                    />
                    {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="subject">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full rounded-2xl border bg-slate-50/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:bg-slate-800/70 ${errors.subject ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}
                    placeholder="Order support"
                  />
                  {errors.subject && <p className="mt-2 text-sm text-rose-500">{errors.subject}</p>}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full rounded-2xl border bg-slate-50/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:bg-slate-800/70 ${errors.message ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}
                    placeholder="Tell us how we can help..."
                  />
                  {errors.message && <p className="mt-2 text-sm text-rose-500">{errors.message}</p>}
                </div>

                {submitted && (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                    Thanks! Your message has been received and our team will get back to you soon.
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">FAQ Preview</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {faqItems.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_15px_45px_-24px_rgba(15,23,42,0.3)] backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
                  <div className="mb-4 inline-flex rounded-2xl bg-emerald-500/15 p-3 text-emerald-600 dark:text-emerald-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rounded-4xl border border-white/60 bg-slate-900/95 p-8 text-center text-white shadow-[0_30px_90px_-30px_rgba(2,8,23,0.75)] dark:border-white/10 lg:p-12">
          <div className="mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-semibold sm:text-4xl">Need immediate assistance?</h2>
            <p className="text-lg leading-8 text-slate-300">
              Browse our curated products and find the perfect addition to your routine.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              Browse Products <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
