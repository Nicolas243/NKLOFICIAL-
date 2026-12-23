'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getMyUnreadCount } from '@/actions/notifications';

/**
 * Client Component: o header é 'use client', portanto o sino não pode ser um
 * Server Component assíncrono (next/headers é proibido no browser). A contagem
 * é buscada via Server Action no mount, espelhando o padrão de sessão do header.
 */
export function NotificationBell({
  href = '/perfil/notificacoes',
  area = 'music',
}: {
  href?: string;
  area?: 'music' | 'income';
}) {
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let ignore = false;

    getMyUnreadCount()
      .then((value) => {
        if (!ignore) setUnread(value);
      })
      .catch(() => {
        // Falha silenciosa: o sino é acessório e não deve quebrar o header.
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <Link
      href={href}
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-neon hover:bg-accent hover:text-neon"
      aria-label={`Notificações ${area === 'income' ? 'de Renda Extra' : 'musicais'}`}
      title="Notificações"
    >
      <Bell size={18} aria-hidden="true" />
      {unread > 0 && (
        <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-neon px-1 text-[10px] font-bold leading-none text-black">
          {unread > 99 ? '99+' : unread}
        </span>
      )}
    </Link>
  );
}