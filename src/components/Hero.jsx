import { motion } from 'framer-motion'
import { HiArrowNarrowRight } from 'react-icons/hi'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden rounded-3xl bg-slate-900/60 px-6 py-16 shadow-soft backdrop-blur">
      <div className="absolute -left-16 top-4 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-4 py-2 text-sm font-medium text-indigo-100"
          >
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            Aspiring Data Scientist / AI Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Hi, I'm [Jagadeesh Babu].
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl text-lg leading-relaxed text-slate-200"
          >
            I build interactive experiences, analyze data for insights, and blend AI with real-world systems. My focus is on learning, shipping polished work, and growing as a developer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="https://frontend-peach-chi-64.vercel.app"
    
              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-indigo-400"
            >
              View Projects
              <HiArrowNarrowRight className="h-5 w-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
          className="relative mt-10 h-[280px] w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/40 p-6 shadow-soft backdrop-blur lg:mt-0"
        >
          <div className="h-full w-full rounded-2xl bg-gradient-to-br from-indigo-500/20 via-slate-900/40 to-emerald-400/10 p-6">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-amber-300" />
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs tracking-wide text-slate-200">Portfolio Preview</span>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-3/4 rounded-full bg-white/10" />
                  <div className="h-3 w-1/2 rounded-full bg-white/10" />
                  <div className="h-3 w-2/3 rounded-full bg-white/10" />
                  <div className="h-3 w-5/6 rounded-full bg-white/10" />
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-200/70">
                This is a placeholder project preview card. Replace this with your own screenshot or a short demo to highlight your best work.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
