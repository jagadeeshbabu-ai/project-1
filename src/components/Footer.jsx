import { HiChevronDoubleUp } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/70 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-slate-200">
        <p className="text-sm">© {new Date().getFullYear()} [B.jagadeesh babu]. Built with React + Tailwind CSS.</p>
        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-100 transition hover:bg-indigo-500/20"
        >
          <HiChevronDoubleUp className="h-4 w-4" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
