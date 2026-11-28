'use client';

import { Bell, Download, ExternalLink, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { trackAnalyticsEvent } from '@/lib/analytics';
import { consumeDeferredInstallPrompt } from '@/lib/pwa/deferred-install-prompt';
import {
  PWA_INSTALLED_EVENT,
  detectInstallPlatform,
  getInstallInstructions,
  isStandaloneDisplayMode,
  markInstallIntent,
  persistPwaInstall,
  type StandaloneNavigator,
} from '@/lib/pwa/install-state';

type Props = {
  href: string;
  programName: string;
  trackingId: string;
  sponsored?: boolean;
  className?: string;
  stopPropagation?: boolean;
  children?: ReactNode;
};

function decodeBase64Url(value: string): ArrayBuffer {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const binary = window.atob(`${value.replaceAll('-', '+').replaceAll('_', '/')}${padding}`);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

async function subscribeIncomePushNotifications(): Promise<void> {
  if (
    typeof window === 'undefined'
    || !('serviceWorker' in navigator)
    || !('PushManager' in window)
    || !('Notification' in window)
  ) {
    return;
  }

  try {
    const configRes = await fetch('/api/notifications/push/config');
    if (!configRes.ok) return;
    const config = (await configRes.json()) as { enabled?: boolean; publicKey?: string | null };
    if (!config.enabled || !config.publicKey) return;

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return;

    const registration = await navigator.serviceWorker.ready;
    const existing = await registration.pushManager.getSubscription();
    const subscription =
      existing
      ?? (await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: decodeBase64Url(config.publicKey),
      }));

    await fetch('/api/notifications/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...subscription.toJSON(),
        appScope: 'renda-extra',
      }),
    });
  } catch (error) {
    console.error('[access-platform] Falha ao ativar notificações:', error);
  }
}

export function AccessPlatformButton({
  href,
  programName,
  trackingId,
  sponsored = false,
  className,
  stopPropagation = false,
  children = 'Acessar plataforma',
}: Props) {
  const [open, setOpen] = useState(false);
  const [acceptNotifications, setAcceptNotifications] = useState(true);
  const [installGuide, setInstallGuide] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false);
        setInstallGuide(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  function openDestinationTab(): void {
    trackAnalyticsEvent('outbound_click', {
      sponsored,
      tracking_id: trackingId,
    });
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  function handleOnlyAccess(): void {
    trackAnalyticsEvent('platform_gate_only_access', { tracking_id: trackingId });
    openDestinationTab();
    setOpen(false);
    setInstallGuide(null);
  }

  async function handleAccessAndInstall(): Promise<void> {
    setBusy(true);
    trackAnalyticsEvent('platform_gate_install_and_access', {
      tracking_id: trackingId,
      accept_notifications: acceptNotifications,
    });

    // Abre a plataforma no gesto imediato do clique para nao ser bloqueado pelo navegador.
    openDestinationTab();

    try {
      markInstallIntent(window.localStorage, 'income');

      if (acceptNotifications) {
        await subscribeIncomePushNotifications();
      }

      const standalone = isStandaloneDisplayMode(window, navigator as StandaloneNavigator);
      if (standalone) {
        setOpen(false);
        setInstallGuide(null);
        return;
      }

      const nativePrompt = consumeDeferredInstallPrompt();
      if (nativePrompt) {
        await nativePrompt.prompt();
        const choice = await nativePrompt.userChoice;
        if (choice.outcome === 'accepted') {
          persistPwaInstall(window.localStorage, 'income');
          window.dispatchEvent(new Event(PWA_INSTALLED_EVENT));
        }
        setOpen(false);
        setInstallGuide(null);
        return;
      }

      const platform = detectInstallPlatform(navigator.userAgent, standalone);
      const instructions = getInstallInstructions(platform, 'income');
      setInstallGuide(instructions);
    } finally {
      setBusy(false);
    }
  }

  const modal = open && typeof document !== 'undefined'
    ? createPortal(
      <div
        className="fixed inset-0 z-[280] flex items-center justify-center bg-black/75 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`access-gate-title-${trackingId}`}
        data-testid="access-platform-modal"
        onMouseDown={(event) => {
          event.stopPropagation();
          if (event.target === event.currentTarget) {
            setOpen(false);
            setInstallGuide(null);
          }
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="w-full max-w-md rounded-2xl border border-neon/40 bg-income-surface p-5 shadow-2xl sm:p-6"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-neon">
                Antes de ir para {programName}
              </p>
              <h2
                id={`access-gate-title-${trackingId}`}
                className="mt-1 font-playfair text-2xl font-bold text-foreground"
              >
                Como você prefere continuar?
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setInstallGuide(null);
              }}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg opacity-70 transition hover:bg-background hover:opacity-100"
              aria-label="Fechar janela"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {installGuide ? (
            <div className="mt-4 space-y-4">
              <p className="text-sm leading-relaxed text-foreground/80">
                A plataforma já foi aberta em outra aba. Para instalar o app de Renda Extra na tela inicial deste dispositivo:
              </p>
              <ol className="space-y-2 rounded-xl border border-border bg-background/80 p-3.5 text-xs leading-relaxed text-foreground/85">
                {installGuide.map((step, idx) => (
                  <li key={step}>
                    <strong className="text-neon">{idx + 1}.</strong> {step}
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setInstallGuide(null);
                }}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-neon px-4 py-2.5 text-sm font-bold text-black transition hover:opacity-90"
              >
                Entendi, fechar
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <div className="rounded-xl border border-neon/45 bg-neon/10 p-3.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleAccessAndInstall()}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neon px-4 py-3 text-center text-sm font-extrabold leading-snug text-black transition hover:opacity-90 disabled:opacity-60"
                >
                  <Download size={16} className="shrink-0" aria-hidden="true" />
                  <span>
                    {busy
                      ? 'Abrindo plataforma e preparando app...'
                      : 'Acessar plataforma + instalar app de renda extra'}
                  </span>
                </button>
                <p className="mt-2 text-xs leading-relaxed text-foreground/75">
                  Salve o app gratuito de Renda Extra na sua tela inicial para não perder novas oportunidades e guias.
                </p>
                <label className="mt-2.5 flex cursor-pointer items-start gap-2 rounded-lg border border-border/80 bg-background/75 p-2.5 text-xs leading-snug text-foreground/85">
                  <input
                    type="checkbox"
                    checked={acceptNotifications}
                    onChange={(event) => setAcceptNotifications(event.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-orange"
                  />
                  <span className="flex items-center gap-1.5">
                    <Bell size={13} className="shrink-0 text-neon" aria-hidden="true" />
                    <span>Aceito receber notificações de novas oportunidades de renda extra</span>
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleOnlyAccess}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-bold text-foreground transition hover:border-neon hover:text-neon"
              >
                <span>Só acessar a plataforma</span>
                <ExternalLink size={14} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>,
      document.body,
    )
    : null;

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          if (stopPropagation) event.stopPropagation();
          setInstallGuide(null);
          setOpen(true);
        }}
        className={className}
      >
        {children}
      </button>
      {modal}
    </>
  );
}
