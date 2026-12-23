'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { MUSIC_PORTAL_HOME } from '@/lib/income-portal'

type MenuItem = { href: string; label: string }
type MenuSection = { heading?: string; items: MenuItem[] }
type MenuGroup = { label: string; sections: MenuSection[] }

const groups: MenuGroup[] = [
  {
    label: 'Instrumento',
    sections: [
      {
        heading: 'Escolha o instrumento',
        items: [
          { href: '/guia-de-cordas?tab=cordas&instrument=violino', label: 'Violino (Padrão)' },
          { href: '/guia-de-cordas?tab=cordas&instrument=viola', label: 'Viola' },
          { href: '/guia-de-cordas?tab=cordas&instrument=violoncelo', label: 'Violoncelo' },
          { href: '/guia-de-cordas?tab=cordas&instrument=contrabaixo', label: 'Contrabaixo' },
          { href: '/guia-de-cordas?tab=cordas&instrument=violino-eletrico', label: 'Violino Elétrico' },
        ],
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
          { href: '/musica/diagnostico', label: 'Diagnóstico Acústico' },
          { href: '/musica/ferramentas', label: 'Afinador e Metrônomo' },
          { href: '/luthiers', label: 'Luthiers' },
        ],
      },
    ],
  },
  {
    label: 'Gráficos',
    sections: [
      {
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
          { href: '/luthiers', label: 'Luthier' },
          { href: '/lojas', label: 'Loja' },
          { href: '/professores', label: 'Professor(a)' },
          { href: '/musica/parceria-lojas', label: 'Seja Loja Parceira' },
        ],
      },
    ],
  },
]

/**
 * Menu rapido de atalhos do Naipe de Cordas (/musica/naipe_cordas).
 * Nao renderiza na Portal Base Home (/), onde vigora AC-002.
 */
export function HomeMenuFallback() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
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
        className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface/90 shadow-sm transition-colors hover:border-orange hover:bg-accent"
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
                    <Link
                      key={`${group.label}-${item.label}-${item.href}`}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded px-1 py-0.5 text-sm opacity-85 transition-colors hover:bg-accent hover:text-neon hover:opacity-100"
                    >
                      {item.label}
                    </Link>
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
