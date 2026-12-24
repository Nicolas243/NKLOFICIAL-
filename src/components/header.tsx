'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Check, ChevronDown, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react'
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
import {
  MUSIC_INSTRUMENTS,
  isInstrumentAwareRoute,
  withMusicInstrumentHref,
  type MusicInstrumentSlug,
} from '@/lib/music-instrument-context'
import { useSelectedMusicInstrument } from '@/components/music/use-selected-instrument'

type NavSubItem = {
  href: string
  label: string
  instrument?: MusicInstrumentSlug
}

type NavItem = {
  href: string
  label: string
  instrument?: MusicInstrumentSlug
  children?: NavSubItem[]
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

const ALL_INSTRUMENT_SLUGS: ReadonlyArray<MusicInstrumentSlug> = [
  'violino',
  'viola',
  'violoncelo',
  'contrabaixo',
  'violino-eletrico',
]

const UPPER_STRINGS_SLUGS: ReadonlyArray<MusicInstrumentSlug> = [
  'violino',
  'viola',
  'violino-eletrico',
]

const STRING_AND_LOWER_SLUGS: ReadonlyArray<MusicInstrumentSlug> = [
  'violino',
  'viola',
  'violoncelo',
  'contrabaixo',
]

const CELLO_AND_BASS_SLUGS: ReadonlyArray<MusicInstrumentSlug> = [
  'violoncelo',
  'contrabaixo',
]

function buildInstrumentChildren(
  baseHref: string,
  slugs: ReadonlyArray<MusicInstrumentSlug> = ALL_INSTRUMENT_SLUGS,
): NavSubItem[] {
  return MUSIC_INSTRUMENTS.filter((item) => slugs.includes(item.slug)).map((item) => ({
    href: withMusicInstrumentHref(baseHref, item.slug),
    label: item.label,
    instrument: item.slug,
  }))
}

function buildMusicNavGroups(instrument: MusicInstrumentSlug): NavGroup[] {
  return [
    {
      id: 'cordas',
      label: 'Cordas',
      sections: [
        {
          items: [
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=cordas', instrument),
              label: 'Instrumentos',
              children: buildInstrumentChildren('/guia-de-cordas?tab=cordas'),
            },
            { href: '/catalogo', label: 'Catálogo de Cordas' },
            { href: '/comparar', label: 'Comparador' },
            {
              href: withMusicInstrumentHref('/musica/diagnostico', instrument),
              label: 'Diagnóstico Acústico',
            },
            {
              href: withMusicInstrumentHref('/musica/ferramentas', instrument),
              label: 'Afinador e Metrônomo',
            },
          ],
        },
      ],
    },
    {
      id: 'graficos',
      label: 'Gráficos',
      sections: [
        {
          items: [
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=cordas', instrument),
              label: 'Cordas',
              children: buildInstrumentChildren('/guia-de-cordas?tab=cordas'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=breus', instrument),
              label: 'Breus',
              children: buildInstrumentChildren('/guia-de-cordas?tab=breus'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=cavaletes', instrument),
              label: 'Cavaletes',
              children: buildInstrumentChildren('/guia-de-cordas?tab=cavaletes'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=espaleiras', instrument),
              label: 'Espaleiras',
              children: buildInstrumentChildren(
                '/guia-de-cordas?tab=espaleiras',
                UPPER_STRINGS_SLUGS,
              ),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=queixeiras', instrument),
              label: 'Queixeiras',
              children: buildInstrumentChildren(
                '/guia-de-cordas?tab=queixeiras',
                UPPER_STRINGS_SLUGS,
              ),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=arcos', instrument),
              label: 'Arcos',
              children: buildInstrumentChildren('/guia-de-cordas?tab=arcos'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=estojos', instrument),
              label: 'Estojos (Cases)',
              children: buildInstrumentChildren('/guia-de-cordas?tab=estojos'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=tipos-instrumento', instrument),
              label: 'Tipos de Instrumento',
              children: buildInstrumentChildren('/guia-de-cordas?tab=tipos-instrumento'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=acessorios', instrument),
              label: 'Acessórios',
              children: buildInstrumentChildren('/guia-de-cordas?tab=acessorios'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=surdinas', instrument),
              label: 'Surdinas',
              children: buildInstrumentChildren('/guia-de-cordas?tab=surdinas'),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=estandartes', instrument),
              label: 'Estandartes',
              children: buildInstrumentChildren(
                '/guia-de-cordas?tab=estandartes',
                STRING_AND_LOWER_SLUGS,
              ),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=espigoes', instrument),
              label: 'Espigões',
              children: buildInstrumentChildren(
                '/guia-de-cordas?tab=espigoes',
                CELLO_AND_BASS_SLUGS,
              ),
            },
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
            { href: '/importacao', label: 'Importação (Método NKL)' },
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
            { href: '/musica/parceria-lojas', label: 'Parceria para Lojas' },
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
            {
              href: withMusicInstrumentHref('/luthiers', instrument),
              label: 'Luthier',
              children: buildInstrumentChildren('/luthiers'),
            },
            {
              href: withMusicInstrumentHref('/professores', instrument),
              label: 'Professor(a)',
              children: buildInstrumentChildren('/professores'),
            },
            {
              href: withMusicInstrumentHref('/lojas', instrument),
              label: 'Loja',
              children: buildInstrumentChildren('/lojas'),
            },
            {
              href: withMusicInstrumentHref('/recomendados', instrument),
              label: 'Equipamentos Recomendados',
              children: [
                { href: '/recomendados?categoria=todos', label: 'Todos' },
                {
                  href: '/recomendados?categoria=violino',
                  label: 'Violino',
                  instrument: 'violino',
                },
                {
                  href: '/recomendados?categoria=viola',
                  label: 'Viola',
                  instrument: 'viola',
                },
                {
                  href: '/recomendados?categoria=cello',
                  label: 'Violoncelo',
                  instrument: 'violoncelo',
                },
              ],
            },
          ],
        },
      ],
    },
  ]
}

const MUSIC_HEADER_TEXT_CLS =
  'inline-flex h-11 shrink-0 items-center rounded-lg px-1.5 text-[14px] font-bold uppercase tracking-tight leading-none whitespace-nowrap transition-colors hover:bg-accent hover:text-neon active:scale-95 xl:px-2 xl:text-[17px] min-[1400px]:text-[19px]'

function MusicInstrumentDropdown({
  selected,
  shortLabel,
  onSelect,
}: {
  selected: MusicInstrumentSlug
  shortLabel: string
  onSelect: (slug: MusicInstrumentSlug) => void
}) {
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
    hoverOpenedAtRef.current = 0
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false)
    }, 140)
  }

  const handleClick = () => {
    clearCloseTimer()
    if (hoverOpenedAtRef.current > 0 && Date.now() - hoverOpenedAtRef.current < 350) {
      hoverOpenedAtRef.current = 0
      setOpen(true)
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
        aria-label={`Instrumento selecionado: ${shortLabel}. Clique para trocar`}
        className={`${MUSIC_HEADER_TEXT_CLS} gap-1 text-foreground`}
      >
        <span>{shortLabel}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Selecionar instrumento"
          className="absolute left-0 top-full z-[99999] pt-2"
        >
          <div className="w-max min-w-[205px] rounded-lg border border-border bg-surface p-1.5 shadow-xl">
            <ul className="flex flex-col">
              {MUSIC_INSTRUMENTS.map((option) => {
                const isSelected = option.slug === selected
                return (
                  <li key={option.slug} role="none">
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      onClick={() => {
                        onSelect(option.slug)
                        setOpen(false)
                      }}
                      className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-md px-3 text-left text-sm font-medium transition-colors whitespace-nowrap hover:bg-accent hover:text-neon ${
                        isSelected ? 'bg-neon/10 text-neon' : 'text-foreground'
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check size={15} aria-hidden="true" className="shrink-0" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

function DesktopDropdown({
  group,
  onSelectInstrument,
}: {
  group: NavGroup
  onSelectInstrument: (slug: MusicInstrumentSlug) => void
}) {
  const [open, setOpen] = useState(false)
  const [activeSubmenuKey, setActiveSubmenuKey] = useState<string | null>(null)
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

  const closeAll = () => {
    setOpen(false)
    setActiveSubmenuKey(null)
  }

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
        setActiveSubmenuKey(null)
      }
    }
    const handleFocusIn = (event: FocusEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
        setActiveSubmenuKey(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        setActiveSubmenuKey(null)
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
    hoverOpenedAtRef.current = 0
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false)
      setActiveSubmenuKey(null)
    }, 160)
  }

  const handleClick = () => {
    clearCloseTimer()
    if (hoverOpenedAtRef.current > 0 && Date.now() - hoverOpenedAtRef.current < 350) {
      hoverOpenedAtRef.current = 0
      setOpen(true)
      return
    }
    setOpen((value) => {
      if (value) setActiveSubmenuKey(null)
      return !value
    })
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
        className={`${MUSIC_HEADER_TEXT_CLS} gap-1 text-foreground`}
      >
        <span>{group.label}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={group.label}
          className={`absolute top-full z-[99999] pt-2 ${group.alignRight ? 'right-0' : 'left-0'}`}
        >
          <div className="w-max min-w-[225px] rounded-lg border border-border bg-surface p-1.5 shadow-xl">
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
                  {section.items.map((item) => {
                    const itemKey = `${group.id}-${item.label}-${item.href}`
                    const hasChildren = Boolean(item.children && item.children.length > 0)
                    const isSubmenuOpen = activeSubmenuKey === itemKey

                    if (!hasChildren) {
                      return (
                        <li
                          key={itemKey}
                          role="none"
                          onMouseEnter={() => setActiveSubmenuKey(null)}
                        >
                          <Link
                            href={item.href}
                            role="menuitem"
                            onClick={() => {
                              if (item.instrument) {
                                onSelectInstrument(item.instrument)
                              }
                              closeAll()
                            }}
                            className="flex min-h-10 w-full items-center rounded-md px-3 text-sm font-medium leading-snug text-foreground transition-colors whitespace-nowrap hover:bg-accent hover:text-neon"
                          >
                            {item.label}
                          </Link>
                        </li>
                      )
                    }

                    return (
                      <li
                        key={itemKey}
                        role="none"
                        className="relative"
                        onMouseEnter={() => setActiveSubmenuKey(itemKey)}
                        onMouseLeave={() => setActiveSubmenuKey(null)}
                      >
                        <Link
                          href={item.href}
                          role="menuitem"
                          aria-haspopup="menu"
                          aria-expanded={isSubmenuOpen}
                          onFocus={() => setActiveSubmenuKey(itemKey)}
                          onClick={() => {
                            if (item.instrument) {
                              onSelectInstrument(item.instrument)
                            }
                            closeAll()
                          }}
                          className={`flex min-h-10 w-full items-center justify-between gap-4 rounded-md px-3 text-sm font-medium leading-snug transition-colors whitespace-nowrap hover:bg-accent hover:text-neon ${
                            isSubmenuOpen ? 'bg-accent text-neon' : 'text-foreground'
                          }`}
                        >
                          <span>{item.label}</span>
                          {group.alignRight ? (
                            <ChevronLeft size={14} aria-hidden="true" className="shrink-0 opacity-75" />
                          ) : (
                            <ChevronRight size={14} aria-hidden="true" className="shrink-0 opacity-75" />
                          )}
                        </Link>

                        {isSubmenuOpen && item.children && (
                          <div
                            role="menu"
                            aria-label={`${item.label} por instrumento`}
                            className={`absolute top-0 z-[100000] ${
                              group.alignRight ? 'right-full pr-1.5' : 'left-full pl-1.5'
                            }`}
                          >
                            <ul className="w-max min-w-[185px] rounded-lg border border-border bg-surface p-1.5 shadow-xl">
                              {item.children.map((child) => (
                                <li
                                  key={`${itemKey}-${child.label}-${child.href}`}
                                  role="none"
                                >
                                  <Link
                                    href={child.href}
                                    role="menuitem"
                                    onClick={() => {
                                      if (child.instrument) {
                                        onSelectInstrument(child.instrument)
                                      }
                                      closeAll()
                                    }}
                                    className="flex min-h-9 w-full items-center rounded-md px-3 text-sm font-medium text-foreground transition-colors whitespace-nowrap hover:bg-accent hover:text-neon"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </li>
                    )
                  })}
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
  onSelectInstrument,
}: {
  group: NavGroup
  onNavigate: () => void
  onSelectInstrument: (slug: MusicInstrumentSlug) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const [openChildKey, setOpenChildKey] = useState<string | null>(null)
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
                {section.items.map((item) => {
                  const itemKey = `${group.id}-mobile-${item.label}-${item.href}`
                  const hasChildren = Boolean(item.children && item.children.length > 0)
                  const childOpen = openChildKey === itemKey

                  if (!hasChildren) {
                    return (
                      <li key={itemKey}>
                        <Link
                          href={item.href}
                          onClick={() => {
                            if (item.instrument) {
                              onSelectInstrument(item.instrument)
                            }
                            onNavigate()
                          }}
                          className="flex min-h-10 items-center rounded-md px-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-accent hover:text-neon"
                        >
                          {item.label}
                        </Link>
                      </li>
                    )
                  }

                  return (
                    <li key={itemKey} className="flex flex-col">
                      <div className="flex items-center justify-between gap-1">
                        <Link
                          href={item.href}
                          onClick={() => {
                            if (item.instrument) {
                              onSelectInstrument(item.instrument)
                            }
                            onNavigate()
                          }}
                          className="flex min-h-10 flex-1 items-center rounded-md px-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-accent hover:text-neon"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Mostrar instrumentos de ${item.label}`}
                          aria-expanded={childOpen}
                          onClick={() =>
                            setOpenChildKey((curr) => (curr === itemKey ? null : itemKey))
                          }
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-foreground/75 transition-colors hover:bg-accent hover:text-neon"
                        >
                          <ChevronDown
                            size={15}
                            aria-hidden="true"
                            className={`transition-transform duration-150 ${childOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>
                      {childOpen && item.children && (
                        <ul className="ml-3 flex flex-col gap-0.5 border-l border-border/70 pl-2 pb-1">
                          {item.children.map((child) => (
                            <li key={`${itemKey}-${child.label}`}>
                              <Link
                                href={child.href}
                                onClick={() => {
                                  if (child.instrument) {
                                    onSelectInstrument(child.instrument)
                                  }
                                  onNavigate()
                                }}
                                className="flex min-h-9 items-center rounded-md px-2 text-xs font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-neon"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}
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
  const router = useRouter()
  const surface = getPortalSurface(pathname)
  const isIncomeRoute = isIncomePortalPath(pathname)
  const { user, loading: sessionLoading } = useSessionUser()
  const { instrument, setInstrument, meta } = useSelectedMusicInstrument()
  const isLoggedIn = Boolean(user)
  const loginArea = surface === 'music' ? 'music' : 'income'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const musicNavGroups = useMemo(() => buildMusicNavGroups(instrument), [instrument])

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

  const handleInstrumentSelect = (slug: MusicInstrumentSlug) => {
    setInstrument(slug)
    if (!isInstrumentAwareRoute(pathname)) return
    const search = typeof window !== 'undefined' ? window.location.search : ''
    const nextHref = withMusicInstrumentHref(`${pathname}${search}`, slug)
    const currentHref = `${pathname}${search}`
    if (nextHref !== currentHref) {
      router.replace(nextHref, { scroll: false })
    }
  }

  const ecosystemAuthBtn = sessionLoading ? null : (
    <Link
      href={isLoggedIn ? '/minha-conta' : buildLoginPath(pathname, null, loginArea)}
      className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-foreground px-4 text-sm font-bold text-background transition-opacity hover:opacity-90 active:scale-95"
    >
      {isLoggedIn ? 'Minha conta' : 'Entrar'}
    </Link>
  )

  const musicAuthBtn = sessionLoading ? null : isLoggedIn ? (
    <Link
      href="/minha-conta"
      className="inline-flex h-11 w-[74px] shrink-0 items-center justify-center rounded-lg bg-foreground px-2 text-center text-[12px] font-bold leading-[1.05] text-background transition-opacity hover:opacity-90 active:scale-95 xl:text-[13px]"
    >
      <span>
        Minha
        <br />
        conta
      </span>
    </Link>
  ) : (
    <Link
      href={buildLoginPath(pathname, null, loginArea)}
      className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-foreground px-3 text-[14px] font-bold uppercase tracking-tight leading-none text-background transition-opacity hover:opacity-90 active:scale-95 xl:text-[17px] min-[1400px]:text-[19px]"
    >
      Entrar
    </Link>
  )

  if (surface === 'ecosystem') {
    const ecosystemLinkCls =
      'inline-flex h-11 items-center text-xs font-semibold uppercase tracking-wider hover:text-neon transition-colors whitespace-nowrap shrink-0'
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
            {ecosystemAuthBtn}
            {isLoggedIn && <NotificationBell href="/programas/notificacoes" area="income" />}
            <PwaInstallButton kind="income" compact />
            <ThemeToggle />
            <button
              className="relative z-[110] flex h-11 w-11 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent lg:hidden"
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

  const closeMobileMenu = () => setMenuOpen(false)

  return (
    <header
      suppressHydrationWarning
      className={`relative z-[100] top-0 w-full border-b border-border bg-[var(--header-bg)] text-foreground backdrop-blur-md transition-transform duration-300 lg:fixed ${scrolled && mounted ? 'lg:-translate-y-full' : 'lg:translate-y-0'}`}
    >
      <div className="mx-auto flex h-16 max-w-[1480px] min-w-0 items-center justify-between gap-2 px-3 sm:px-4">
        <div className="flex min-w-0 shrink-0 items-center gap-1">
          <Link
            href="/"
            aria-label="Portal NKL — ir para a página inicial"
            className={`${MUSIC_HEADER_TEXT_CLS} gap-1.5 text-foreground`}
          >
            <span>Portal</span>
            <Image
              src="/NKL/NKL.png"
              alt="NKL"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 object-contain dark:invert"
            />
          </Link>
          <div className="hidden items-center lg:flex">
            <MusicInstrumentDropdown
              selected={instrument}
              shortLabel={meta.shortLabel}
              onSelect={handleInstrumentSelect}
            />
          </div>
        </div>

        <nav
          className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1"
          aria-label="Navegação musical"
        >
          <Link href={MUSIC_PORTAL_HOME} className={`${MUSIC_HEADER_TEXT_CLS} text-foreground`}>
            Home
          </Link>
          {musicNavGroups.map((group) => (
            <DesktopDropdown
              key={group.id}
              group={group}
              onSelectInstrument={setInstrument}
            />
          ))}
          <Link href="/contatos" className={`${MUSIC_HEADER_TEXT_CLS} text-foreground`}>
            Contatos
          </Link>
        </nav>

        <div className="relative z-[99999] flex shrink-0 items-center gap-1.5 sm:gap-2">
          {musicAuthBtn}
          {isLoggedIn && <NotificationBell />}
          <PwaInstallButton kind="music" compact />
          <ThemeToggle />
          <button
            className="relative z-[110] flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent lg:hidden"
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
          className="relative z-[105] max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-surface text-foreground shadow-xl lg:hidden"
        >
          <div className="border-b border-border/70 px-3 py-3">
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/60">
              Instrumento ativo
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MUSIC_INSTRUMENTS.map((option) => {
                const active = option.slug === instrument
                return (
                  <button
                    key={option.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      handleInstrumentSelect(option.slug)
                      closeMobileMenu()
                    }}
                    className={`inline-flex h-10 items-center rounded-lg border px-3 text-xs font-bold transition-colors ${
                      active
                        ? 'border-neon bg-neon/15 text-neon'
                        : 'border-border bg-background text-foreground hover:border-neon/60'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          <nav aria-label="Navegação secundária" className="flex flex-col gap-0.5 px-3 py-3">
            <Link
              href={MUSIC_PORTAL_HOME}
              onClick={closeMobileMenu}
              className="flex min-h-11 items-center rounded-md px-2 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-accent hover:text-neon"
            >
              Home
            </Link>
            {musicNavGroups.map((group) => (
              <MobileNavGroup
                key={group.id}
                group={group}
                onNavigate={closeMobileMenu}
                onSelectInstrument={setInstrument}
              />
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
