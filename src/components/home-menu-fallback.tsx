'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { MUSIC_PORTAL_HOME } from '@/lib/income-portal'
import {
  MUSIC_INSTRUMENTS,
  withMusicInstrumentHref,
  type MusicInstrumentSlug,
} from '@/lib/music-instrument-context'
import { useSelectedMusicInstrument } from '@/components/music/use-selected-instrument'

type MenuItem = {
  href: string;
  label: string;
  instrument?: MusicInstrumentSlug;
  children?: MenuItem[];
}
type MenuSection = { heading?: string; items: MenuItem[] }
type MenuGroup = { label: string; sections: MenuSection[] }

function buildFallbackGroups(instrument: MusicInstrumentSlug): MenuGroup[] {
  return [
    {
      label: 'Instrumento',
      sections: [
        {
          heading: 'Escolha o instrumento',
          items: MUSIC_INSTRUMENTS.map((item) => ({
            href: withMusicInstrumentHref('/guia-de-cordas?tab=cordas', item.slug),
            label: item.label,
            instrument: item.slug,
          })),
        },
      ],
    },
    {
      label: 'Cordas',
      sections: [
        {
          heading: 'Ferramentas e Guias',
          items: [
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
            {
              href: withMusicInstrumentHref('/luthiers', instrument),
              label: 'Luthiers',
            },
          ],
        },
      ],
    },
    {
      label: 'Gráficos',
      sections: [
        {
          items: [
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=cordas', instrument), label: 'Cordas' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=breus', instrument), label: 'Breus' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=cavaletes', instrument), label: 'Cavaletes' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=espaleiras', instrument), label: 'Espaleiras' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=queixeiras', instrument), label: 'Queixeiras' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=arcos', instrument), label: 'Arcos' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=estojos', instrument), label: 'Estojos (Cases)' },
            { href: withMusicInstrumentHref('/guia-de-cordas?tab=tipos-instrumento', instrument), label: 'Tipos de Instrumento' },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=acessorios', instrument),
              label: 'Acessórios',
              children: MUSIC_INSTRUMENTS.map((item) => ({
                href: withMusicInstrumentHref('/guia-de-cordas?tab=acessorios', item.slug),
                label: item.label,
                instrument: item.slug,
              })),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=surdinas', instrument),
              label: 'Surdinas',
              children: MUSIC_INSTRUMENTS.map((item) => ({
                href: withMusicInstrumentHref('/guia-de-cordas?tab=surdinas', item.slug),
                label: item.label,
                instrument: item.slug,
              })),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=estandartes', instrument),
              label: 'Estandartes',
              children: MUSIC_INSTRUMENTS.filter((item) =>
                ['violino', 'viola', 'violoncelo', 'contrabaixo'].includes(item.slug)
              ).map((item) => ({
                href: withMusicInstrumentHref('/guia-de-cordas?tab=estandartes', item.slug),
                label: item.label,
                instrument: item.slug,
              })),
            },
            {
              href: withMusicInstrumentHref('/guia-de-cordas?tab=espigoes', instrument),
              label: 'Espigões',
              children: MUSIC_INSTRUMENTS.filter((item) =>
                ['violoncelo', 'contrabaixo'].includes(item.slug)
              ).map((item) => ({
                href: withMusicInstrumentHref('/guia-de-cordas?tab=espigoes', item.slug),
                label: item.label,
                instrument: item.slug,
              })),
            },
          ],
        },
      ],
    },
    {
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
      label: 'Notícias',
      sections: [
        {
          items: [
            { href: '/noticias', label: 'Notícias' },
            { href: '/musica/parceria-lojas', label: 'Parceria para Lojas' },
            { href: '/noticias#anunciar', label: 'Anunciar' },
          ],
        },
      ],
    },
    {
      label: 'Encontre um...',
      sections: [
        {
          items: [
            { href: withMusicInstrumentHref('/luthiers', instrument), label: 'Luthier' },
            { href: withMusicInstrumentHref('/lojas', instrument), label: 'Loja' },
            { href: withMusicInstrumentHref('/professores', instrument), label: 'Professor(a)' },
            {
              href: withMusicInstrumentHref('/recomendados', instrument),
              label: 'Equipamentos Recomendados',
            },
            { href: '/musica/parceria-lojas', label: 'Seja Loja Parceira' },
          ],
        },
      ],
    },
  ]
}

/**
 * Menu rapido de atalhos do Naipe de Cordas (/musica/naipe_cordas).
 * Nao renderiza na Portal Base Home (/), onde vigora AC-002.
 */
export function HomeMenuFallback() {
  const pathname = usePathname()
  const { instrument, setInstrument } = useSelectedMusicInstrument()
  const groups = useMemo(() => buildFallbackGroups(instrument), [instrument])
  const [open, setOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        setActiveSubmenu(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setActiveSubmenu(null)
      }
    }
    const onScroll = () => setScrolled(window.scrollY > 80)
    document.addEventListener('mousedown', fn)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('mousedown', fn)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (pathname === '/') return null

  return (
    <div
      ref={ref}
      className={
        scrolled
          ? 'fixed top-3 left-3 z-[200] flex items-start gap-2'
          : 'relative z-30 -mb-14 flex items-start gap-2 self-start pt-2'
      }
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menu de navegação"
        aria-expanded={open}
        aria-controls="home-menu-fallback-panel"
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface/90 shadow-sm transition-colors hover:border-orange hover:bg-accent"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          id="home-menu-fallback-panel"
          className="absolute top-full left-0 mt-2 flex max-h-[calc(100dvh-5.5rem)] w-[min(260px,calc(100vw-2rem))] flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-surface p-4 shadow-xl"
        >
          <Link
            href={MUSIC_PORTAL_HOME}
            onClick={() => setOpen(false)}
            className="font-playfair font-bold transition-colors hover:text-neon"
          >
            Naipe de Cordas
          </Link>
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-xs font-semibold uppercase tracking-wider text-neon hover:underline"
          >
            Portal NKL (Início)
          </Link>
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-1 border-t border-border/60 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider opacity-60">
                {group.label}
              </span>
              {group.sections.map((section, sectionIndex) => (
                <div key={section.heading ?? `${group.label}-section-${sectionIndex}`} className="flex flex-col gap-0.5">
                  {sectionIndex > 0 && (
                    <div className="my-1 border-t border-border/60" aria-hidden="true" />
                  )}
                  {section.heading && (
                    <span className="pt-0.5 text-[10px] font-semibold uppercase tracking-wider opacity-50">
                      {section.heading}
                    </span>
                  )}
                  {section.items.map((item) => (
                    <div key={`${group.label}-${item.label}-${item.href}`} className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1">
                        <Link
                          href={item.href}
                          onClick={() => {
                            if (item.instrument) setInstrument(item.instrument)
                            setOpen(false)
                            setActiveSubmenu(null)
                          }}
                          className="min-w-0 flex-1 rounded px-1 py-0.5 text-sm opacity-85 transition-colors hover:bg-accent hover:text-neon hover:opacity-100"
                        >
                          {item.label}
                        </Link>
                        {item.children && (
                          <button
                            type="button"
                            aria-label={`${item.label} por instrumento`}
                            aria-expanded={activeSubmenu === item.href}
                            onClick={() => setActiveSubmenu((current) => current === item.href ? null : item.href)}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-foreground/75 transition-colors hover:bg-accent hover:text-neon"
                          >
                            <ChevronDown
                              size={14}
                              aria-hidden="true"
                              className={`transition-transform ${activeSubmenu === item.href ? 'rotate-180' : ''}`}
                            />
                          </button>
                        )}
                      </div>
                      {item.children && activeSubmenu === item.href && (
                        <div className="ml-2 flex flex-col gap-0.5 border-l border-border/70 pl-2">
                          {item.children.map((child) => (
                            <Link
                              key={`${item.href}-${child.instrument ?? child.label}`}
                              href={child.href}
                              onClick={() => {
                                if (child.instrument) setInstrument(child.instrument)
                                setOpen(false)
                                setActiveSubmenu(null)
                              }}
                              className="rounded px-1 py-0.5 text-sm opacity-85 transition-colors hover:bg-accent hover:text-neon hover:opacity-100"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
          <Link
            href="/contatos"
            onClick={() => setOpen(false)}
            className="border-t border-border/60 pt-2 text-sm font-bold transition-colors hover:text-neon"
          >
            Contatos
          </Link>
        </div>
      )}
    </div>
  )
}
