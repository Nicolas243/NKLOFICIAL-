'use client';

import Link from 'next/link';
import {
  Briefcase,
  GraduationCap,
  LayoutGrid,
  Megaphone,
  Music2,
  Send,
  Users,
} from 'lucide-react';

export type AdminAreaKey =
  | 'hub'
  | 'programas'
  | 'musica'
  | 'vendas'
  | 'cursos'
  | 'comunidade'
  | 'publicador';

const ADMIN_AREAS: ReadonlyArray<{
  key: AdminAreaKey;
  label: string;
  href: string;
  icon: typeof LayoutGrid;
}> = [
  { key: 'hub', label: 'Visão Geral', href: '/admin', icon: LayoutGrid },
  { key: 'programas', label: 'Renda Extra', href: '/programas/admin', icon: Briefcase },
  { key: 'musica', label: 'NKL Musical', href: '/admin/musica', icon: Music2 },
  { key: 'vendas', label: 'Vendas e Anúncios', href: '/admin/vendas', icon: Megaphone },
  { key: 'cursos', label: 'Cursos e Bússola', href: '/admin/cursos', icon: GraduationCap },
  { key: 'comunidade', label: 'Comunidade e Push', href: '/admin/comunidade', icon: Users },
  { key: 'publicador', label: 'Publicador', href: '/admin/publicador', icon: Send },
];

export function AdminAreaNav({ active }: { active: AdminAreaKey }) {
  return (
    <nav
      aria-label="Navegação entre áreas administrativas"
      className="mb-6 rounded-2xl border border-border bg-surface/90 p-2 backdrop-blur"
    >
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
        {ADMIN_AREAS.map((area) => {
          const isActive = area.key === active;
          const Icon = area.icon;
          return (
            <Link
              key={area.key}
              href={area.href}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? 'border-neon bg-neon text-white dark:text-slate-950'
                  : 'border-transparent bg-transparent text-foreground/75 hover:border-neon/40 hover:bg-background hover:text-foreground'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{area.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
