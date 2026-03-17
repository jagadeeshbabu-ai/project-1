import { useState } from 'react'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { SiGithub, SiLinkedin } from 'react-icons/si'

export default function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const isFilled = fields.name && fields.email && fields.message

  function handleChange(event) {
    setFields((prev) => ({ ...prev, [event.target.name]: event.target.value }))
    setStatus('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isFilled) {
      setStatus('Please fill in all fields before sending.')
      return
    }

    // For demo purposes, just show success state.
    setStatus('Thanks! Your message is queued in the UI (no backend configured).')
    setFields({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative rounded-3xl bg-slate-900/50 px-6 py-14 shadow-soft backdrop-blur">
      <div className="absolute -left-24 top-6 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -right-24 bottom-6 h-60 w-60 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Get in touch</h2>
            <p className="max-w-lg text-base text-slate-200">
              Have a project idea or want to connect? Send a message using the form or reach out through email or social platforms.
            </p>

            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/40 p-6">
              <div className="flex items-center gap-3 text-slate-200">
                <HiMail className="h-6 w-6 text-indigo-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Email</p>
                  <p className="text-sm text-slate-300">boddujagadeesh225@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <HiPhone className="h-6 w-6 text-emerald-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Phone</p>
                  <p className="text-sm text-slate-300">+91 7993859963</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <HiLocationMarker className="h-6 w-6 text-indigo-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Cheepurlapadu</p>
                  <p className="text-sm text-slate-300">India</p>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <a
                  href="https://github.com/jagadeeshbabu-ai"
                  className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-100 transition hover:bg-indigo-500/20"
                >
                  <SiGithub className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/jagadesh-babu-46b712287"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-400/20"
                >
                  <SiLinkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-slate-950/40 p-8 shadow-soft backdrop-blur"
          >
            <h3 className="text-xl font-semibold text-white">Send a message</h3>
            <p className="mt-2 text-sm text-slate-300">
              Fill in the form and I will get back to you as soon as possible. This form uses UI-only submission for demo purposes.
            </p>

            <div className="mt-6 grid gap-4">
              <label className="space-y-1 text-sm text-slate-200">
                <span>Name</span>
                <input
                  name="name"
                  value={fields.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-1 text-sm text-slate-200">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  value={fields.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
                  placeholder="you@example.com"
                />
              </label>
              <label className="space-y-1 text-sm text-slate-200">
                <span>Message</span>
                <textarea
                  name="message"
                  value={fields.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full resize-none rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
                  placeholder="Tell me about your project..."
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Send message
              </button>
              {status && <p className="text-sm text-slate-200/80">{status}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
