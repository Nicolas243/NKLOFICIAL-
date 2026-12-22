'use client';

import { Bell, CheckCircle2, Download, ExternalLink, Languages, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { sendProgramClickBeacon, type ProgramClickTracking } from '@/components/ui/outbound-link';
import { trackAnalyticsEvent } from '@/lib/analytics';
import {
  buildPtBrTranslateUrl,
  type PlatformChoice,
} from '@/lib/multi-project-programs';
import { consumeDeferredInstallPrompt } from '@/lib/pwa/deferred-install-prompt';

export { buildPtBrTranslateUrl };
import {
  PWA_INSTALLED_EVENT,
  detectInstallPlatform,
  getInstallInstructions,
  hasPersistedPwaInstall,
  isStandaloneDisplayMode,
  markInstallIntent,
  persistPwaInstall,
  type StandaloneNavigator,
} from '@/lib/pwa/install-state';

const PLATFORM_GATE_SEEN_KEY = 'nkl_platform_gate_seen_v1';

type Props = {
  href: string;
  programName: string;
  trackingId: string;
  sponsored?: boolean;
  className?: string;
  stopPropagation?: boolean;
  clickTracking?: ProgramClickTracking;
  platformOptions?: readonly PlatformChoice[];
  foreignLanguage?: boolean;
  children?: ReactNode;
};

function decodeBase64Url(value: string): ArrayBuffer {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const binary = window.atob(`${value.replaceAll('-', '+').replaceAll('_', '/')}${padding}`);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function shouldSkipPlatformGate(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (window.localStorage.getItem(PLATFORM_GATE_SEEN_KEY) === '1') return true;
    if (isStandaloneDisplayMode(window, navigator as StandaloneNavigator)) return true;
    if (hasPersistedPwaInstall(window.localStorage, 'income')) return true;
  } catch {
    return false;
  }
  return false;
}

function markPlatformGateSeen(): void {
  try {
    window.localStorage.setItem(PLATFORM_GATE_SEEN_KEY, '1');
  } catch {
    // ignore storage quota/privacy mode errors
  }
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
  clickTracking,
  platformOptions,
  foreignLanguage = false,
  children = 'Acessar plataforma',
}: Props) {
  const [open, setOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [installGuide, setInstallGuide] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);

  const hasMultiPlatformPicker = Boolean(platformOptions && platformOptions.length >= 2);
  const singleTranslateUrl = foreignLanguage ? buildPtBrTranslateUrl(href) : null;

  useEffect(() => {
    if (!open && !pickerOpen) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false);
        setPickerOpen(false);
        setInstallGuide(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, pickerOpen]);

  function openUrlWithTracking(targetHref: string, targetTrackingId: string): void {
    sendProgramClickBeacon(clickTracking, targetHref);
    trackAnalyticsEvent('outbound_click', {
      destination: targetHref,
      sponsored,
      tracking_id: targetTrackingId,
      ...(clickTracking?.placement ? { placement: clickTracking.placement } : {}),
      ...(clickTracking?.subid ? { subid: clickTracking.subid } : {}),
    });
    window.open(targetHref, '_blank', 'noopener,noreferrer');
  }

  function openDestinationTab(): void {
    openUrlWithTracking(href, trackingId);
  }

  function handleTriggerClick(event: React.MouseEvent<HTMLButtonElement>): void {
    if (stopPropagation) event.stopPropagation();
    if (hasMultiPlatformPicker) {
      setPickerOpen(true);
      return;
    }
    if (shouldSkipPlatformGate()) {
      openDestinationTab();
      return;
    }
    setInstallGuide(null);
    setOpen(true);
  }

  function handleChoiceClick(choice: PlatformChoice): void {
    openUrlWithTracking(choice.href, choice.trackingId);
    setPickerOpen(false);
  }

  function handleOnlyAccess(): void {
    markPlatformGateSeen();
    trackAnalyticsEvent('platform_gate_only_access', { tracking_id: trackingId });
    openDestinationTab();
    setOpen(false);
    setInstallGuide(null);
  }

  async function handleAccessComplete(): Promise<void> {
    if (busy) return;
    setBusy(true);
    markPlatformGateSeen();
    trackAnalyticsEvent('platform_gate_install_and_access', {
      tracking_id: trackingId,
      accept_notifications: true,
    });

    // Abre a plataforma no gesto imediato do clique para nao ser bloqueado pelo navegador.
    openDestinationTab();

    try {
      markInstallIntent(window.localStorage, 'income');
      await subscribeIncomePushNotifications();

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
                Não perca novas oportunidades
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
                A plataforma já foi aberta em outra aba. Para salvar o atalho de Renda Extra na tela inicial:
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
            <div className="mt-5 flex flex-col items-center">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleAccessComplete()}
                className="w-full cursor-pointer rounded-2xl border-2 border-neon bg-neon px-5 py-4 text-left text-black shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-65"
              >
                <span className="flex items-center justify-between gap-2 text-base font-extrabold leading-tight">
                  <span>{busy ? 'Abrindo plataforma...' : 'Acessar plataforma completa'}</span>
                  <Download size={18} className="shrink-0" aria-hidden="true" />
                </span>
                <span className="mt-3 block space-y-1.5 border-t border-black/15 pt-2.5 text-xs font-semibold leading-snug text-black/85">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0" aria-hidden="true" />
                    <span>Aceito adicionar o atalho do app de Renda Extra na tela inicial</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Bell size={14} className="shrink-0" aria-hidden="true" />
                    <span>Aceito receber notificações de novas oportunidades e guias</span>
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleOnlyAccess}
                className="mt-4 cursor-pointer text-xs font-medium text-foreground/70 underline underline-offset-4 transition hover:text-foreground"
              >
                Apenas acessar plataforma
              </button>

              {singleTranslateUrl && (
                <a
                  href={singleTranslateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    markPlatformGateSeen();
                    setOpen(false);
                    setInstallGuide(null);
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-foreground/65 underline underline-offset-4 transition hover:text-neon"
                >
                  <Languages size={13} aria-hidden="true" />
                  <span>Abrir página traduzida (PT-BR)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>,
      document.body,
    )
    : null;

  const pickerModal = pickerOpen && hasMultiPlatformPicker && platformOptions && typeof document !== 'undefined'
    ? createPortal(
      <div
        className="fixed inset-0 z-[280] flex items-center justify-center bg-black/75 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`platform-picker-title-${trackingId}`}
        data-testid="platform-picker-modal"
        onMouseDown={(event) => {
          event.stopPropagation();
          if (event.target === event.currentTarget) {
            setPickerOpen(false);
          }
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-neon/40 bg-income-surface p-5 shadow-2xl sm:p-6"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-neon">
                {programName}
              </p>
              <h2
                id={`platform-picker-title-${trackingId}`}
                className="mt-1 font-playfair text-2xl font-bold text-foreground"
              >
                Escolha por qual plataforma deseja entrar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg opacity-70 transition hover:bg-background hover:opacity-100"
              aria-label="Fechar escolha de plataforma"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-4 space-y-2.5">
            {platformOptions.map((option) => {
              const optionTranslateUrl = foreignLanguage ? buildPtBrTranslateUrl(option.href) : null;
              return (
                <li
                  key={option.id}
                  className="rounded-xl border border-border bg-background/85 p-3.5 transition-colors hover:border-neon/50"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-foreground">{option.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-foreground/75">{option.summaryPtBr}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-neon/40 bg-neon/10 px-2.5 py-0.5 text-[11px] font-bold text-neon">
                      {option.payLabel}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleChoiceClick(option)}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-neon px-3.5 py-1.5 text-xs font-bold text-black transition-opacity hover:opacity-90"
                    >
                      <span>Entrar em {option.label}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </button>
                    {optionTranslateUrl && (
                      <a
                        href={optionTranslateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-foreground/65 underline underline-offset-4 transition hover:text-neon"
                      >
                        <Languages size={13} aria-hidden="true" />
                        <span>Traduzir PT-BR</span>
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>,
      document.body,
    )
    : null;

  return (
    <>
      <button
        type="button"
        onClick={handleTriggerClick}
        className={className}
      >
        {children}
      </button>
      {modal}
      {pickerModal}
    </>
  );
}
