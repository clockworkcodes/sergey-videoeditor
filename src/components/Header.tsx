import { useEffect, useState } from 'react'
import { nav, site } from '../data/content'
import { btn, container, linkSm, tgLink } from '../lib'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between md:h-[72px]`}>
        <a href="#top" className="font-serif text-[26px] font-black leading-none tracking-tight md:text-[28px]">
          {site.logo}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Основное меню">
          <ul className="flex gap-7">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={`${linkSm} text-muted transition-colors duration-300 hover:text-fg`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="h-[1px] w-10 bg-white/15" aria-hidden />
          <a href={tgLink} target="_blank" rel="noopener" className={`${btn} h-9 px-4 text-[11px]`}>
            Связаться
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex size-11 flex-col items-center justify-center gap-[7px] md:hidden"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-fg transition-transform duration-300 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-fg transition-transform duration-300 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="fade-in border-t border-line md:hidden" aria-label="Мобильное меню">
          <ul className={container}>
            {nav.map((n) => (
              <li key={n.href} className="border-b border-line">
                <a href={n.href} onClick={() => setOpen(false)} className={`${linkSm} block py-5 text-fg`}>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="py-6">
              <a href={tgLink} target="_blank" rel="noopener" className={`${btn} h-12 w-full text-xs`}>
                Связаться
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
