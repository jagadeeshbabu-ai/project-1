import { motion } from 'framer-motion'
import { HiExternalLink } from 'react-icons/hi'

const projects = [
  {
    title: 'E-commerce Website',
    description:
      'A responsive online store built with HTML, CSS and JavaScript. Includes a cart system, login flow, and payment integration (mock).',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    link: 'https://frontend-peach-chi-64.vercel.app',
  },
  {
    title: 'Data Analysis Project',
    description:
      'A hands-on data analysis project using Pandas, NumPy, and Matplotlib. Focused on data cleaning, visualization, and actionable insights.',
    tags: ['Pandas', 'NumPy', 'Matplotlib', 'Visualization'],
    link: '#',
  },
  
]

export default function Projects() {
  return (
    <section id="projects" className="relative rounded-3xl bg-slate-900/50 px-6 py-14 shadow-soft backdrop-blur">
      <div className="absolute -left-20 top-8 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Projects</h2>
            <p className="mt-2 max-w-xl text-base text-slate-200">
              Here are a few projects that showcase the kind of systems I enjoy building — from full-stack web apps to data-driven ML explorations.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-indigo-400"
          >
            Reach out for collaboration
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 p-6 shadow-soft backdrop-blur"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-400/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">{project.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-200 transition hover:text-indigo-50"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View demo
                    <HiExternalLink className="h-4 w-4" />
                  </a>
                  <span className="text-xs text-slate-400">Coming soon</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
