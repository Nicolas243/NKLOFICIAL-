export type DeferredBeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

let deferredPrompt: DeferredBeforeInstallPromptEvent | null = null;

export function setDeferredInstallPrompt(event: DeferredBeforeInstallPromptEvent | null): void {
  deferredPrompt = event;
}

export function getDeferredInstallPrompt(): DeferredBeforeInstallPromptEvent | null {
  return deferredPrompt;
}

export function consumeDeferredInstallPrompt(): DeferredBeforeInstallPromptEvent | null {
  const current = deferredPrompt;
  deferredPrompt = null;
  return current;
}
