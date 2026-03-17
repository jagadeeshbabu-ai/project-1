import { motion } from 'framer-motion'
import { SiPython, SiHtml5, SiCss3, SiJavascript, SiTailwindcss, SiPandas } from 'react-icons/si'

const skillGroups = [
  {
    title: 'Data & ML',
    skills: [
      { name: 'Python', icon: SiPython, level: 90 },
      { name: 'NumPy', icon: SiPython, level: 85 },
      { name: 'Pandas', icon: SiPandas, level: 85 },
      { name: 'Matplotlib', icon: SiPython, level: 80 },
      { name: 'Seaborn', icon: SiPython, level: 75 },
      { name: 'Machine Learning', icon: SiPython, level: 75 },
    ],
  },
  {
    title: 'Web Dev',
    skills: [
      { name: 'HTML', icon: SiHtml5, level: 90 },
      { name: 'CSS', icon: SiCss3, level: 85 },
      { name: 'JavaScript', icon: SiJavascript, level: 85 },
      { name: 'React', icon: SiJavascript, level: 80 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 80 },
    ],
  },
]

function SkillBar({ name, Icon, level }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/40 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-indigo-300" />
          <span className="text-sm font-semibold text-slate-100">{name}</span>
        </div>
        <span className="text-xs font-medium text-slate-200">{level}%</span>
      </div>
      <div className="mt-3 h-2 w-full rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-400"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative rounded-3xl bg-slate-900/50 px-6 py-14 shadow-soft backdrop-blur">
      <div className="absolute -left-24 top-10 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -right-16 bottom-8 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Skills</h2>
            <p className="mt-2 max-w-xl text-base text-slate-200">
              A snapshot of the tools and technologies I enjoy working with. These are the skills I use to build projects, analyze data, and create polished experiences.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              <div className="grid gap-3">
                {group.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} Icon={skill.icon} level={skill.level} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
