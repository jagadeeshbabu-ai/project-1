import { useEffect, useState } from 'react'
import { HiMoon, HiSun } from 'react-icons/hi'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = stored ?? (systemPrefersDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
  }, [])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-indigo-400 hover:bg-slate-900/60 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:border-slate-600 dark:hover:bg-slate-800/60"
      aria-label="Toggle dark mode"
    >
      {theme === 'dark' ? (
        <HiSun className="h-5 w-5 text-amber-300" />
      ) : (
        <HiMoon className="h-5 w-5 text-indigo-200" />
      )}
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
