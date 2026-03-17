import { motion } from 'framer-motion'
import { HiAcademicCap, HiLocationMarker } from 'react-icons/hi'

export default function About() {
  return (
    <section id="about" className="relative rounded-3xl bg-slate-900/50 px-6 py-14 shadow-soft backdrop-blur">
      <div className="absolute -left-20 top-0 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">About Me</h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-200">
            I am a passionate aspiring Data Scientist and AI Engineer from India. My journey has involved learning core data analysis techniques, building web experiences, and applying machine learning to real-world datasets. I love blending data, code, and design to build solutions that make an impact.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-900/50 px-4 py-3">
              <HiAcademicCap className="h-5 w-5 text-indigo-300" />
              <div>
                <p className="text-sm font-semibold text-slate-100">Education</p>
                <p className="text-sm text-slate-300">[B-tech,ECE / Narasaraopeta enginnering college]</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-900/50 px-4 py-3">
              <HiLocationMarker className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-sm font-semibold text-slate-100">narasaraopeta</p>
                <p className="text-sm text-slate-300">India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1"
        >
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-emerald-400/10 p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-white">My focus areas</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              I enjoy building intuitive interfaces, cleaning and exploring data, and experimenting with machine learning. I am constantly learning new tools, practicing problem solving, and shipping small projects to grow my portfolio.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-300">
              <li>✅ Data cleaning & visualization with Pandas / Matplotlib</li>
              <li>✅ Building responsive UI using modern HTML/CSS/JS</li>
              <li>✅ Bringing AI models to edge & embedded systems</li>
              <li>✅ Iterating quickly with feedback and real-world data</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
