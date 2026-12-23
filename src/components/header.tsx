'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { useSessionUser } from '@/components/use-session-user'
import { ThemeToggle } from '@/components/theme-toggle'
import { PwaInstallButton } from '@/components/pwa'
import {
  INCOME_PORTAL_ROUTES,
  MUSIC_PORTAL_HOME,
  getPortalSurface,
  getSuggestionHref,
  isIncomePortalPath,
} from '@/lib/income-portal'
import { NotificationBell } from '@/components/notification-bell'
import { buildLoginPath } from '@/lib/auth/return-intent'

type NavItem = {
  href: string
  label: string
}

type NavSection = {
  heading?: string
  items: NavItem[]
}

type NavGroup = {
  id: string
  label: string
  alignRight?: boolean
  sections: NavSection[]
}

const MUSIC_INSTRUMENT_GROUP: NavGroup = {
  id: 'instrumentos',
  label: 'Violino',
  sections: [
    {
      items: [
        { href: '/guia-de-cordas?tab=cordas&instrument=violino', label: 'Violino' },
        { href: '/guia-de-cordas?tab=cordas&instrument=viola', label: 'Viola' },
        { href: '/guia-de-cordas?tab=cordas&instrument=violoncelo', label: 'Cello' },
        { href: '/guia-de-cordas?tab=cordas&instrument=contrabaixo', label: 'Contrabaixo' },
        { href: '/guia-de-cordas?tab=cordas&instrument=violino-eletrico', label: 'Violino Elétrico' },
      ],
    },
  ],
}

const MUSIC_NAV_GROUPS: NavGroup[] = [
  {
    id: 'cordas',
    label: 'Cordas',
    sections: [
      {
        heading: 'Instrumentos',
        items: [
          { href: '/guia-de-cordas?tab=cordas&instrument=violino', label: 'Violino (Padrão)' },
          { href: '/guia-de-cordas?tab=cordas&instrument=viola', label: 'Viola' },
          { href: '/guia-de-cordas?tab=cordas&instrument=violoncelo', label: 'Violoncelo' },
          { href: '/guia-de-cordas?tab=cordas&instrument=contrabaixo', label: 'Contrabaixo' },
          { href: '/guia-de-cordas?tab=cordas&instrument=violino-eletrico', label: 'Violino Elétrico' },
        ],
      },
      {
        heading: 'Ferramentas e Guias',
        items: [
          { href: '/catalogo', label: 'Catálogo de Cordas' },
          { href: '/comparar', label: 'Comparador' },
          { href: '/musica/diagnostico', label: 'Diagnóstico Acústico' },
          { href: '/musica/ferramentas', label: 'Afinador e Metrônomo' },
          { href: '/luthiers', label: 'Luthiers' },
        ],
      },
    ],
  },
  {
    id: 'graficos',
    label: 'Gráficos',
    sections: [
      {
        heading: 'Guias Comparativos',
        items: [
          { href: '/guia-de-cordas?tab=cordas&instrument=violino', label: 'Cordas' },
          { href: '/guia-de-cordas?tab=breus', label: 'Breus' },
          { href: '/guia-de-cordas?tab=cavaletes', label: 'Cavaletes' },
          { href: '/guia-de-cordas?tab=espaleiras', label: 'Espaleiras' },
          { href: '/guia-de-cordas?tab=queixeiras', label: 'Queixeiras' },
          { href: '/guia-de-cordas?tab=arcos', label: 'Arcos' },
          { href: '/guia-de-cordas?tab=estojos', label: 'Estojos (Cases)' },
          { href: '/guia-de-cordas?tab=tipos-violino', label: 'Tipos de Violino' },
          { href: '/guia-de-cordas?tab=contrabaixo-equipamentos', label: 'Contrabaixo e Equipamentos' },
        ],
      },
    ],
  },
  {
    id: 'luteria',
    label: 'Luteria',
    sections: [
      {
        items: [
          { href: '/clinica', label: 'Clínica de Luteria' },
          { href: '/fisica-do-som', label: 'Física do Som' },
        ],
      },
    ],
  },
  {
    id: 'noticias',
    label: 'Notícias',
    alignRight: true,
    sections: [
      {
        items: [
          { href: '/noticias', label: 'Notícias' },
          { href: '/noticias/anunciar', label: 'Anunciar' },
        ],
      },
    ],
  },
  {
    id: 'encontre',
    label: 'Encontre um...',
    alignRight: true,
    sections: [
      {
        items: [
          { href: '/luthiers', label: 'Luthier' },
          { href: '/professores', label: 'Professor(a)' },
          { href: '/recomendados', label: 'Loja' },
        ],
      },
    ],
  },
]

function DesktopDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const hoverOpenedAtRef = useRef<number>(0)
  const menuId = useId()

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleFocusIn = (event: FocusEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('focusin', handleFocusIn)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      clearCloseTimer()
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('focusin', handleFocusIn)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleMouseEnter = () => {
    clearCloseTimer()
    if (!open) {
      hoverOpenedAtRef.current = Date.now()
      setOpen(true)
    }
  }

  const handleMouseLeave = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false)
    }, 140)
  }

  const handleClick = () => {
    clearCloseTimer()
    if (open && Date.now() - hoverOpenedAtRef.current < 300) {
      hoverOpenedAtRef.current = 0
      return
    }
    setOpen((value) => !value)
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-xs font-medium uppercase tracking-wider transition-colors hover:text-neon active:scale-95 xl:text-sm"
      >
        <span>{group.label}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={group.label}
          className={`absolute top-full z-[99999] pt-2 ${group.alignRight ? 'right-0' : 'left-0'}`}
        >
          <div className="max-h-[calc(100dvh-5rem)] w-max min-w-[230px] max-w-[min(90vw,320px)] overflow-y-auto rounded-lg border border-border bg-surface p-1.5 shadow-xl">
            {group.sections.map((section, sectionIndex) => (
              <div key={section.heading ?? `${group.id}-section-${sectionIndex}`}>
                {sectionIndex > 0 && (
                  <div role="separator" className="my-1.5 border-t border-border/80" />
                )}
                {section.heading && (
                  <p
                    role="presentation"
                    className="px-3 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/55"
                  >
                    {section.heading}
                  </p>
                )}
                <ul className="flex flex-col">
                  {section.items.map((item) => (
                    <li key={`${group.id}-${item.label}-${item.href}`} role="none">
                      <Link
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpen(false)}
                        className="flex min-h-10 w-full items-center rounded-md px-3 text-sm font-medium leading-snug text-foreground transition-colors hover:bg-accent hover:text-neon whitespace-nowrap"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function MobileNavGroup({
  group,
  onNavigate,
}: {
  group: NavGroup
  onNavigate: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  const panelId = useId()

  return (
    <div className="border-b border-border/60 last:border-b-0">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="flex min-h-11 w-full items-center justify-between rounded-md px-2 text-left text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-accent hover:text-neon"
      >
        <span>{group.label}</span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {expanded && (
        <div id={panelId} className="pb-2 pl-3 pr-1">
          {group.sections.map((section, sectionIndex) => (
            <div key={section.heading ?? `${group.id}-mobile-${sectionIndex}`}>
              {sectionIndex > 0 && (
                <div className="my-1.5 border-t border-border/70" aria-hidden="true" />
              )}
              {section.heading && (
                <p className="px-2 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/55">
                  {section.heading}
                </p>
              )}
              <ul className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <li key={`${group.id}-mobile-${item.label}-${item.href}`}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="flex min-h-10 items-center rounded-md px-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-accent hover:text-neon"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function Header() {
  const mounted = useSyncExternalStore(() => () => { }, () => true, () => false)
  const pathname = usePathname()
  const surface = getPortalSurface(pathname)
  const isIncomeRoute = isIncomePortalPath(pathname)
  const { user, loading: sessionLoading } = useSessionUser()
  const isLoggedIn = Boolean(user)
  const loginArea = surface === 'music' ? 'music' : 'income'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  if (surface === 'home') return null

  const authBtn = sessionLoading ? null : (
    <Link
      href={isLoggedIn ? '/minha-conta' : buildLoginPath(pathname, null, loginArea)}
      className="inline-flex min-h-11 items-center justify-center rounded-[3px] bg-foreground px-4 text-sm font-bold text-background transition-opacity hover:opacity-90 active:scale-95 shrink-0"
    >
      {isLoggedIn ? 'Minha conta' : 'Entrar'}
    </Link>
  )

  if (surface === 'ecosystem') {
    const ecosystemLinkCls =
      'inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-wider hover:text-neon transition-colors whitespace-nowrap shrink-0'
    const portalLinks = (
      <>
        <Link href="/" className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>Início</Link>
        <Link href={INCOME_PORTAL_ROUTES.catalog} className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>Renda Extra</Link>
        <Link href="/ia" className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>IA</Link>
        <Link href="/idiomas" className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>Idiomas</Link>
        <Link href="/ofertas/bussola-negocios" className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>Bússola</Link>
        <Link href={MUSIC_PORTAL_HOME} className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>Cordas</Link>
        <Link href={getSuggestionHref(pathname)} className={ecosystemLinkCls} onClick={() => setMenuOpen(false)}>Sugerir</Link>
      </>
    )

    const brandHref = isIncomeRoute ? INCOME_PORTAL_ROUTES.catalog : '/'
    const brandTitle = isIncomeRoute ? 'Renda Extra' : 'Portal NKL'
    const brandSubtitle = isIncomeRoute
      ? 'Guias e oportunidades'
      : 'Guias e ferramentas NKL'

    return (
      <header className="relative z-[100] top-0 w-full border-b border-border bg-[var(--header-bg)] text-foreground shadow-[0_8px_30px_rgba(11,22,40,0.12)] backdrop-blur-md dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] lg:fixed">
        <div className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-3 px-4 py-1.5">
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/" aria-label="Ir para o início do Portal NKL" className="shrink-0">
              <Image src="/NKL/NKL.png" alt="Logo do Portal NKL" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-contain dark:invert" />
            </Link>
            <Link href={brandHref} className="group min-w-0">
              <span className="block whitespace-nowrap font-playfair text-lg font-bold tracking-tight sm:text-xl">{brandTitle}</span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] opacity-60 xl:block">{brandSubtitle}</span>
            </Link>
          </div>
          <nav className="hidden items-center gap-3.5 lg:flex xl:gap-5" aria-label="Navegação do Portal NKL">{portalLinks}</nav>
          <div className="relative z-[99999] flex shrink-0 items-center gap-2 sm:gap-2.5">
            {authBtn}
            {isLoggedIn && <NotificationBell href="/programas/notificacoes" area="income" />}
            <PwaInstallButton kind="income" />
            <ThemeToggle />
            <button
              className="relative z-[110] flex h-11 w-11 items-center justify-center rounded-md transition-colors hover:bg-accent lg:hidden"
              aria-label="Menu de Renda Extra"
              aria-expanded={menuOpen}
              aria-controls="partner-mobile-navigation"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="partner-mobile-navigation" className="flex flex-col gap-1 border-t border-border bg-surface px-4 py-4 text-foreground lg:hidden">
            {portalLinks}
          </nav>
        )}
      </header>
    )
  }

  const desktopLinkCls =
    'inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-xs font-medium uppercase tracking-wider transition-colors hover:text-neon active:scale-95 xl:text-sm'

  const closeMobileMenu = () => setMenuOpen(false)

  return (
    <header
      suppressHydrationWarning
      className={`relative z-[100] top-0 w-full border-b border-border bg-[var(--header-bg)] text-foreground backdrop-blur-md transition-transform duration-300 lg:fixed ${scrolled && mounted ? 'lg:-translate-y-full' : 'lg:translate-y-0'}`}
    >
      <div className="mx-auto flex h-14 max-w-[1280px] min-w-0 items-center justify-between gap-2 px-4">
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <Link
            href="/"
            aria-label="Portal NKL — ir para o início"
            className="inline-flex shrink-0 items-center gap-2 hover:text-neon transition-colors"
          >
            <Image
              src="/NKL/NKL.png"
              alt="Portal NKL"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain dark:invert"
            />
            <span className="hidden whitespace-nowrap font-playfair text-base font-bold tracking-tight sm:inline">
              Portal NKL
            </span>
          </Link>
          <div className="hidden lg:flex items-center">
            <DesktopDropdown group={MUSIC_INSTRUMENT_GROUP} />
          </div>
        </div>

        <nav className="hidden items-center gap-3 lg:flex xl:gap-5" aria-label="Navegação musical">
          <Link href={MUSIC_PORTAL_HOME} className={desktopLinkCls}>Home</Link>
          {MUSIC_NAV_GROUPS.map((group) => (
            <DesktopDropdown key={group.id} group={group} />
          ))}
          <Link href="/contatos" className={desktopLinkCls}>Contatos</Link>
        </nav>

        <div className="relative z-[99999] flex shrink-0 items-center gap-2 sm:gap-2.5">
          {authBtn}
          {isLoggedIn && <NotificationBell />}
          <PwaInstallButton kind="music" />
          <ThemeToggle />
          <button
            className="relative z-[110] flex h-11 w-11 items-center justify-center rounded-md transition-colors hover:bg-accent lg:hidden"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          suppressHydrationWarning
          className="relative z-[105] max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-border bg-surface text-foreground shadow-xl lg:hidden"
        >
          <nav aria-label="Navegação secundária" className="flex flex-col gap-0.5 px-3 py-3">
            <MobileNavGroup group={MUSIC_INSTRUMENT_GROUP} onNavigate={closeMobileMenu} />
            <Link
              href={MUSIC_PORTAL_HOME}
              onClick={closeMobileMenu}
              className="flex min-h-11 items-center rounded-md px-2 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-accent hover:text-neon"
            >
              Home
            </Link>
            {MUSIC_NAV_GROUPS.map((group) => (
              <MobileNavGroup key={group.id} group={group} onNavigate={closeMobileMenu} />
            ))}
            <Link
              href="/contatos"
              onClick={closeMobileMenu}
              className="flex min-h-11 items-center rounded-md px-2 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-accent hover:text-neon"
            >
              Contatos
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
