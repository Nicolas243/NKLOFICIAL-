'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

function decodeBase64Url(value: string): ArrayBuffer {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const binary = window.atob(`${value.replaceAll('-', '+').replaceAll('_', '/')}${padding}`);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

type AppScope = 'portal' | 'renda-extra' | 'musica' | 'idiomas' | 'ia';

function detectAppScope(pathname: string): AppScope {
  if (pathname.startsWith('/musica') || pathname.startsWith('/catalogo') || pathname.startsWith('/luthiers')) {
    return 'musica';
  }
  if (pathname.startsWith('/programas') || pathname.startsWith('/guias/renda-extra') || pathname.startsWith('/blog/renda-extra')) {
    return 'renda-extra';
  }
  if (pathname.startsWith('/blog/aprender') || pathname.startsWith('/guias/')) {
    return 'idiomas';
  }
  if (pathname.startsWith('/ia')) {
    return 'ia';
  }
  return 'portal';
}

const subscribeNoop = () => () => undefined;

export function PushToggle() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'enabled' | 'unavailable' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const appScope = useSyncExternalStore(
    subscribeNoop,
    () => detectAppScope(window.location.pathname),
    () => 'portal' as AppScope,
  );

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    void navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    void navigator.serviceWorker.ready.then(async (registration) => {
      const subscription = await registration.pushManager?.getSubscription();
      if (subscription) setStatus('enabled');
    }).catch(() => undefined);
  }, []);

  async function disablePush(): Promise<void> {
    setStatus('loading');
    setFeedback(null);
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await fetch('/api/notifications/push/unsubscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        });
        await subscription.unsubscribe();
      }
      setStatus('idle');
      setFeedback('Notificações desativadas neste aparelho.');
    } catch (error) {
      console.error('[push] Falha ao desativar notificações:', error);
      setStatus('error');
      setFeedback('Não foi possível desativar agora. Tente atualizar a página.');
    }
  }

  async function enablePush(): Promise<void> {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      setStatus('unavailable');
      setFeedback('Este navegador não suporta notificações Web Push.');
      return;
    }

    setStatus('loading');
    setFeedback(null);
    try {
      const configuration = await fetch('/api/notifications/push/config', { cache: 'no-store' }).then(async (response) => {
        if (!response.ok) throw new Error('Falha ao carregar configuração de push.');
        return response.json() as Promise<{ enabled: boolean; publicKey: string | null }>;
      });
      if (!configuration.enabled || !configuration.publicKey) {
        setStatus('unavailable');
        setFeedback('Notificações push temporariamente indisponíveis.');
        return;
      }

      if (Notification.permission === 'denied') {
        setStatus('error');
        setFeedback('Permissão bloqueada no navegador. Libere as notificações nas configurações do site.');
        return;
      }

      const permission = Notification.permission === 'granted'
        ? 'granted'
        : await Notification.requestPermission();
      if (permission !== 'granted') {
        setStatus('error');
        setFeedback('Permissão não concedida. Autorize o aviso do navegador para ativar.');
        return;
      }

      await navigator.serviceWorker.register('/sw.js');
      const registration = await navigator.serviceWorker.ready;
      const applicationServerKey = decodeBase64Url(configuration.publicKey);

      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) {
        try {
          subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey,
          });
        } catch (subscribeError) {
          if (subscribeError instanceof DOMException && subscribeError.name === 'InvalidStateError') {
            const stale = await registration.pushManager.getSubscription();
            if (stale) await stale.unsubscribe();
            subscription = await registration.pushManager.subscribe({
              userVisibleOnly: true,
              applicationServerKey,
            });
          } else {
            throw subscribeError;
          }
        }
      }

      const response = await fetch('/api/notifications/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...subscription.toJSON(),
          appScope,
        }),
      });
      if (response.status === 401) {
        setStatus('error');
        setFeedback('Faça login na sua conta para vincular as notificações a este aparelho.');
        return;
      }
      if (!response.ok) throw new Error('Falha ao registrar inscrição de push.');

      setStatus('enabled');
      setFeedback('Notificações ativas e sincronizadas neste aparelho.');
    } catch (error) {
      console.error('[push] Falha ao ativar notificações:', error);
      setStatus('error');
      setFeedback('Não foi possível sincronizar agora. Se o app já estava instalado, recarregue e tente novamente.');
    }
  }

  return (
    <div className="mt-6 rounded-xl border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold">Notificações no dispositivo</p>
        <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/70">
          App: {appScope}
        </span>
      </div>
      <p className="mt-1 text-sm opacity-70">Receba avisos quando houver uma atualização importante na área deste app.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => { void (status === 'enabled' ? disablePush() : enablePush()); }}
          disabled={status === 'loading' || status === 'unavailable'}
          className="rounded-md bg-neon px-4 py-2 text-sm font-bold text-black disabled:opacity-50"
        >
          {status === 'loading'
            ? 'Sincronizando...'
            : status === 'enabled'
              ? 'Notificações ativas (desativar)'
              : status === 'unavailable'
                ? 'Indisponível neste navegador'
                : 'Ativar notificações'}
        </button>
        {status === 'enabled' && (
          <button
            type="button"
            onClick={() => { void enablePush(); }}
            className="rounded-md border border-border px-3 py-2 text-xs font-semibold hover:border-neon hover:text-neon"
          >
            Sincronizar aparelho
          </button>
        )}
      </div>
      {feedback && (
        <p
          role={status === 'error' ? 'alert' : 'status'}
          className={`mt-3 text-xs font-medium ${status === 'error' ? 'text-red-400' : 'text-emerald-500'}`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
