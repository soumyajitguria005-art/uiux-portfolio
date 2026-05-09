import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navItems } from '../data/portfolio'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#0F0F0F]/70 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#hero" className="flex items-center gap-3" aria-label="Soumyajit home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#7C4DFF] text-sm font-black shadow-[0_0_32px_rgba(124,77,255,0.55)]">
            S
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">Soumyajit</span>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-zinc-400 transition duration-300 hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-[#7C4DFF]/40 bg-[#7C4DFF]/10 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,77,255,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#7C4DFF]/20 lg:inline-flex"
        >
          Hire Me
        </a>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#0F0F0F]/95 px-5 py-4 backdrop-blur-2xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
