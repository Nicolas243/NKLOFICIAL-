'use client';

import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getTutorialRoute,
  getTutorialEventArea,
  getTutorialSuggestionKey,
  HOME_TUTORIAL_SEEN_KEY,
  type TutorialArea,
} from '@/lib/tutorial-areas';

type TutorialStep = {
  targetSelector: string;
  title: string;
  description: string;
};

type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type Viewport = {
  width: number;
  height: number;
};

const OPEN_EVENT = 'nkl:open-onboarding';
const CARD_GAP = 16;
const VIEWPORT_PADDING = 16;
const INITIAL_DELAY_MS = 900;
const TARGET_RETRY_MS = 120;
const SCROLL_SETTLE_MS = 350;
const TOOLTIP_HEIGHT_ESTIMATE = 230;
const FALLBACK_SELECTORS = ['main h1', 'main', 'body'] as const;

const DEFAULT_STEPS: TutorialStep[] = [
  {
    targetSelector: '#income-wizard-trigger',
    title: 'Descubra seu perfil ideal',
    description: 'Responda às perguntas do guia para receber uma seleção inicial de oportunidades alinhadas ao seu momento.',
  },
  {
    targetSelector: '#search-input',
    title: 'Pesquise por uma oportunidade',
    description: 'Digite o nome de uma plataforma, categoria ou tag para reduzir o catálogo ao que interessa.',
  },
  {
    targetSelector: '#category-filters',
    title: 'Refine por categoria',
    description: 'Use o filtro de categoria para comparar caminhos parecidos sem misturar perfis muito diferentes.',
  },
  {
    targetSelector: '[data-tutorial="program-card-0"]',
    title: 'Conheça um cartão real',
    description: 'Abra o primeiro cartão para conferir nota, potencial, requisitos e os próximos passos da oportunidade.',
  },
  {
    targetSelector: '[data-tutorial="program-rating"]',
    title: 'Leia a nota da comunidade',
    description: 'A nota mostra o contexto disponível no portal; abra o cartão para conferir as avaliações e os limites da informação.',
  },
  {
    targetSelector: '#programs-grid',
    title: 'Compare as oportunidades',
    description: 'Aqui você encontra os cartões do catálogo. Abra uma oportunidade para conferir nota, potencial e próximos passos.',
  },
];

const MUSIC_STEPS: TutorialStep[] = [
  {
    targetSelector: '.radial-menu-intro',
    title: 'Explore o mapa musical',
    description: 'Passe pelas fatias para encontrar cordas, luthiers, professores e guias do Portal NKL.',
  },
  {
    targetSelector: 'a[href="/catalogo"]',
    title: 'Compare cordas',
    description: 'Abra o catálogo para consultar especificações e avaliações da comunidade.',
  },
  {
    targetSelector: 'a[href="/luthiers"]',
    title: 'Encontre um profissional',
    description: 'Consulte o diretório de luthiers e veja as opções de contato disponíveis.',
  },
];

const ROUTE_STEPS: Record<string, TutorialStep[]> = {
  'music:/musica/naipe_cordas': [
    {
      targetSelector: 'main h1',
      title: 'Bem-vindo ao Naipe de Cordas',
      description: 'Use o menu superior para alternar entre instrumentos, gráficos comparativos, diagnóstico acústico e ferramentas.',
    },
    {
      targetSelector: '#sound-charts-showcase-heading',
      title: 'Explore os gráficos interativos',
      description: 'Consulte os mapas de cordas, breus, cavaletes, arcos e acessórios para comparar características sonoras.',
    },
    {
      targetSelector: 'a[href="/catalogo"]',
      title: 'Acesse o catálogo completo',
      description: 'Filtre por instrumento, tensão, núcleo e faixa de preço para encontrar a corda ideal.',
    },
  ],
  'music:/guia-de-cordas': [
    {
      targetSelector: 'main h1',
      title: 'Guia de Cordas e Gráficos',
      description: 'Aqui você visualiza mapas interativos de cordas, breus, cavaletes, espaleiras, queixeiras, arcos e estojos.',
    },
    {
      targetSelector: '[role="tablist"]',
      title: 'Troque de gráfico pelas abas',
      description: 'Alterne entre as 9 categorias e selecione o instrumento desejado para comparar brilho, calor, projeção e resposta.',
    },
    {
      targetSelector: 'main',
      title: 'Dica de leitura',
      description: 'Clique nos pontos ou cartões do gráfico para ver detalhes técnicos e links diretos para o catálogo.',
    },
  ],
  'music:/musica/diagnostico': [
    {
      targetSelector: 'main h1',
      title: 'Diagnóstico Acústico',
      description: 'Descreva o comportamento sonoro do seu instrumento para receber recomendações direcionadas de ajuste e encordoamento.',
    },
    {
      targetSelector: 'nav[aria-label="Breadcrumb"]',
      title: 'Volte rapidamente ao portal',
      description: 'Use a trilha de navegação ou o menu superior para acessar o comparador, ferramentas e luthiers.',
    },
    {
      targetSelector: 'main',
      title: 'Siga as etapas do diagnóstico',
      description: 'Informe o instrumento e os sintomas percebidos para comparar possíveis causas e opções recomendadas.',
    },
  ],
  'music:/musica/ferramentas': [
    {
      targetSelector: 'main h1',
      title: 'Afinador e Metrônomo',
      description: 'Use as ferramentas de estudo diretamente no navegador para afinar seu instrumento e manter o andamento preciso.',
    },
    {
      targetSelector: 'main',
      title: 'Prática assistida',
      description: 'Permita o acesso ao microfone apenas quando quiser usar o afinador cromático em tempo real.',
    },
  ],
  'music:/comparar': [
    {
      targetSelector: 'main h1',
      title: 'Comparador de Cordas',
      description: 'Coloque diferentes modelos lado a lado para avaliar material, tensão, projeção e perfil sonoro.',
    },
    {
      targetSelector: '#comparativos-diretos-comparar',
      title: 'Comparativos diretos',
      description: 'Veja duelos práticos entre jogos populares para acelerar sua escolha.',
    },
    {
      targetSelector: '#tabela-nucleo-clima-comparar',
      title: 'Núcleo e resposta ao clima',
      description: 'Consulte como cada tipo de núcleo reage à umidade e às variações de temperatura.',
    },
  ],
  'music:/catalogo': [
    {
      targetSelector: 'main h1',
      title: 'Catálogo Avançado de Cordas',
      description: 'Pesquise por marca, modelo ou característica e use os filtros para comparar materiais, tensão e faixas de preço.',
    },
    {
      targetSelector: '#comparativos-cordas-catalogo',
      title: 'Explore comparativos e guias',
      description: 'Use os quadros de referência para diferenciar núcleo, timbre e comportamento antes de abrir cada modelo.',
    },
    {
      targetSelector: '#tabela-curada-cordas',
      title: 'Tabela curada de cordas',
      description: 'Compare rapidamente as especificações principais e acesse a página detalhada de cada jogo.',
    },
  ],
  'music:/luthiers': [
    {
      targetSelector: 'main h1',
      title: 'Diretório de Luthiers',
      description: 'Encontre profissionais especializados em ajuste, manutenção e restauração de instrumentos de arco.',
    },
    {
      targetSelector: 'main',
      title: 'Filtre e entre em contato',
      description: 'Explore os perfis listados para consultar cidade, especialidades e canais de atendimento disponíveis.',
    },
  ],
  'music:/noticias/:slug': [
    {
      targetSelector: 'main',
      title: 'Leia a notícia',
      description: 'Confira o conteúdo completo e use as tags para encontrar assuntos relacionados.',
    },
  ],
};

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function getStepsForRoute(routeKey: string | undefined, area: TutorialArea, fallback: TutorialStep[]): TutorialStep[] {
  if (routeKey && ROUTE_STEPS[routeKey]) return ROUTE_STEPS[routeKey];
  return area === 'music' ? MUSIC_STEPS : fallback;
}

type OpenTutorialEvent = CustomEvent<{ area?: TutorialArea }>;

function getVisibleSteps(steps: TutorialStep[]): TutorialStep[] {
  return steps.filter((step) => {
    const target = document.querySelector(step.targetSelector);
    if (!target) return false;
    const rect = target.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
}

function buildFallbackStep(area: TutorialArea): TutorialStep {
  const matchedSelector =
    FALLBACK_SELECTORS.find((selector) => {
      const target = document.querySelector(selector);
      if (!target) return false;
      const rect = target.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    }) ?? 'body';

  return {
    targetSelector: matchedSelector,
    title: area === 'music' ? 'Guia rápido do Naipe de Cordas' : 'Guia rápido do Portal NKL',
    description:
      area === 'music'
        ? 'Use o menu superior para alternar entre Cordas, Gráficos comparativos, Luteria, Diagnóstico Acústico e Ferramentas. Pressione Esc para fechar este guia.'
        : 'Navegue pelos filtros, cartões e links do menu superior para explorar os recursos disponíveis nesta página. Pressione Esc para fechar este guia.',
  };
}

function resolveTutorialSteps(candidateSteps: TutorialStep[], area: TutorialArea): TutorialStep[] {
  const visible = getVisibleSteps(candidateSteps);
  if (visible.length > 0) return visible;
  return [buildFallbackStep(area)];
}

export function SpotlightTutorial({ steps = DEFAULT_STEPS }: { steps?: TutorialStep[] }) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [activeSteps, setActiveSteps] = useState<TutorialStep[]>([]);
  const [spotlight, setSpotlight] = useState<SpotlightRect | null>(null);
  const [viewport, setViewport] = useState<Viewport | null>(null);
  const [mounted, setMounted] = useState(false);
  const [suggestionVisible, setSuggestionVisible] = useState(false);

  const tutorialRoute = getTutorialRoute(pathname);
  const area = tutorialRoute?.area ?? null;

  const completeTutorial = useCallback((): void => {
    if (area) {
      writeStorage(getTutorialSuggestionKey(tutorialRoute?.key ?? area), 'true');
      if (pathname === '/') writeStorage(HOME_TUTORIAL_SEEN_KEY, 'true');
    }
    setIsOpen(false);
    setSuggestionVisible(false);
    setActiveSteps([]);
    setSpotlight(null);
  }, [area, pathname, tutorialRoute?.key]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true);
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!area) return;

    const closeOverlays = (): void => {
      setIsOpen(false);
      setSuggestionVisible(false);
    };
    document.addEventListener('nkl:close-overlays', closeOverlays);

    function openTutorial(event?: OpenTutorialEvent): void {
      const requestedArea = event ? getTutorialEventArea(event) : undefined;
      if (requestedArea && requestedArea !== area) return;
      const currentArea = area;
      if (!currentArea) return;
      document.dispatchEvent(new Event('nkl:close-overlays'));
      const availableSteps = resolveTutorialSteps(
        getStepsForRoute(tutorialRoute?.key, currentArea, steps),
        currentArea,
      );
      setSuggestionVisible(false);
      setActiveSteps(availableSteps);
      setStepIndex(0);
      setSpotlight(null);
      setIsOpen(true);
    }

    const handleOpenTutorial = (event: Event): void => openTutorial(event as OpenTutorialEvent);
    document.addEventListener(OPEN_EVENT, handleOpenTutorial);
    const timer = window.setTimeout(() => {
      const suggestionKey = getTutorialSuggestionKey(tutorialRoute?.key ?? area);
      const homeAlreadySeen = pathname === '/' && readStorage(HOME_TUTORIAL_SEEN_KEY);
      if (!readStorage(suggestionKey) && !homeAlreadySeen) setSuggestionVisible(true);
    }, INITIAL_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener(OPEN_EVENT, handleOpenTutorial);
      document.removeEventListener('nkl:close-overlays', closeOverlays);
    };
  }, [area, pathname, steps, tutorialRoute?.key]);

  useEffect(() => {
    if (!isOpen || activeSteps.length === 0) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let retryTimer: number | undefined;
    let frame: number | undefined;
    let settleTimer: number | undefined;
    let requestedScroll = false;

    function removeInvalidCurrentStep(): void {
      const remainingSteps = getVisibleSteps(activeSteps).filter((step) => step !== activeSteps[stepIndex]);
      if (remainingSteps.length === 0) {
        completeTutorial();
        return;
      }
      setActiveSteps(remainingSteps);
      setStepIndex((index) => Math.min(index, remainingSteps.length - 1));
    }

    function updateSpotlight(): void {
      const currentStep = activeSteps[stepIndex];
      const target = currentStep ? document.querySelector(currentStep.targetSelector) : null;
      if (!target) {
        retryTimer = window.setTimeout(updateSpotlight, TARGET_RETRY_MS);
        return;
      }

      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        removeInvalidCurrentStep();
        return;
      }

      const isRootOrTall =
        target === document.body ||
        target === document.documentElement ||
        rect.height >= window.innerHeight * 0.8;

      const isOutsideViewport =
        !isRootOrTall &&
        (rect.top < VIEWPORT_PADDING || rect.bottom > window.innerHeight - VIEWPORT_PADDING);

      if (isOutsideViewport && !requestedScroll) {
        requestedScroll = true;
        target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
        settleTimer = window.setTimeout(updateSpotlight, SCROLL_SETTLE_MS);
      }

      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const clampedTop = Math.max(0, Math.min(rect.top, vh));
      const clampedLeft = Math.max(0, Math.min(rect.left, vw));
      const clampedBottom = Math.max(clampedTop, Math.min(rect.bottom, vh));
      const clampedRight = Math.max(clampedLeft, Math.min(rect.right, vw));

      setViewport({ width: vw, height: vh });
      setSpotlight({
        top: clampedTop,
        left: clampedLeft,
        width: Math.max(0, clampedRight - clampedLeft),
        height: Math.max(0, clampedBottom - clampedTop),
      });
    }

    const handleViewportChange = (): void => {
      frame = window.requestAnimationFrame(updateSpotlight);
    };

    updateSpotlight();
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, { passive: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      if (retryTimer !== undefined) window.clearTimeout(retryTimer);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange);
    };
  }, [activeSteps, completeTutorial, isOpen, stepIndex]);

  useEffect(() => {
    if (!isOpen || !activeSteps[stepIndex]) return;

    const target = document.querySelector(activeSteps[stepIndex].targetSelector);
    if (!target || target === document.body || target === document.documentElement) return;

    const handleTargetClick = (event: Event): void => {
      const eventTarget = event.target;
      if (eventTarget instanceof Node && dialogRef.current?.contains(eventTarget)) return;
      completeTutorial();
    };

    target.addEventListener('click', handleTargetClick, true);
    return () => target.removeEventListener('click', handleTargetClick, true);
  }, [activeSteps, completeTutorial, isOpen, stepIndex]);

  useEffect(() => {
    if (!isOpen) return;

    function closeWithEscape(event: KeyboardEvent): void {
      if (event.key === 'Escape') completeTutorial();
    }

    document.addEventListener('keydown', closeWithEscape);
    return () => document.removeEventListener('keydown', closeWithEscape);
  }, [completeTutorial, isOpen]);

  function dismissSuggestion(): void {
    if (tutorialRoute) writeStorage(getTutorialSuggestionKey(tutorialRoute.key), 'true');
    setSuggestionVisible(false);
  }

  function openFromSuggestion(): void {
    dismissSuggestion();
    document.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { area } }));
  }

  function nextStep(): void {
    if (stepIndex >= activeSteps.length - 1) {
      completeTutorial();
      return;
    }
    setStepIndex((index) => index + 1);
    setSpotlight(null);
  }

  if (!mounted) return null;

  const suggestion = suggestionVisible && !isOpen && area
    ? createPortal(
      <aside
        className="fixed bottom-[10.5rem] right-5 z-[180] w-[min(22rem,calc(100vw-2.5rem))] rounded-2xl border border-orange/30 bg-surface p-4 text-foreground shadow-xl"
        aria-label="Sugestão de guia rápido"
      >
        <p className="text-sm font-bold">Quer uma ajuda rápida?</p>
        <p className="mt-1 text-xs leading-relaxed text-foreground/70">
          Veja como explorar esta página do Portal NKL.
        </p>
        <div className="mt-3 flex items-center justify-end gap-3">
          <button type="button" onClick={dismissSuggestion} className="min-h-10 px-2 text-xs font-bold text-foreground/60 underline hover:text-foreground">Agora não</button>
          <button type="button" onClick={openFromSuggestion} className="min-h-10 rounded-md bg-orange px-3 py-2 text-xs font-bold text-white hover:bg-orange-dark">Ver guia</button>
        </div>
      </aside>,
      document.body,
    )
    : null;

  if (!isOpen || !spotlight || !viewport || !activeSteps[stepIndex]) return suggestion;

  const step = activeSteps[stepIndex];
  const cardWidth = Math.min(360, viewport.width - VIEWPORT_PADDING * 2);
  const isFullViewportTarget = spotlight.height >= viewport.height * 0.7;
  const cardLeft = isFullViewportTarget
    ? Math.max(VIEWPORT_PADDING, Math.round((viewport.width - cardWidth) / 2))
    : Math.min(
      Math.max(spotlight.left, VIEWPORT_PADDING),
      viewport.width - cardWidth - VIEWPORT_PADDING,
    );
  const rawCardTop = isFullViewportTarget
    ? Math.max(VIEWPORT_PADDING, Math.round((viewport.height - TOOLTIP_HEIGHT_ESTIMATE) / 2))
    : spotlight.top + spotlight.height + CARD_GAP > viewport.height - TOOLTIP_HEIGHT_ESTIMATE
      ? spotlight.top - TOOLTIP_HEIGHT_ESTIMATE - CARD_GAP
      : spotlight.top + spotlight.height + CARD_GAP;
  const cardTop = Math.min(
    Math.max(VIEWPORT_PADDING, rawCardTop),
    Math.max(VIEWPORT_PADDING, viewport.height - TOOLTIP_HEIGHT_ESTIMATE - VIEWPORT_PADDING),
  );

  return createPortal(
    <>
      {suggestion}
      <div
        ref={dialogRef}
        data-spotlight-tutorial="true"
        className="pointer-events-none fixed inset-0 z-[310]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="spotlight-tutorial-title"
      >
        <div className="pointer-events-auto fixed left-0 right-0 top-0 bg-black/40 transition-all duration-300" style={{ height: Math.max(0, spotlight.top) }} aria-hidden="true" />
        <div className="pointer-events-auto fixed right-0 bg-black/40 transition-all duration-300" style={{ top: spotlight.top, left: spotlight.left + spotlight.width, height: spotlight.height }} aria-hidden="true" />
        <div className="pointer-events-auto fixed bottom-0 left-0 right-0 bg-black/40 transition-all duration-300" style={{ top: spotlight.top + spotlight.height }} aria-hidden="true" />
        <div className="pointer-events-auto fixed left-0 bg-black/40 transition-all duration-300" style={{ top: spotlight.top, width: Math.max(0, spotlight.left), height: spotlight.height }} aria-hidden="true" />
        <div className="pointer-events-none fixed rounded-xl border-2 border-orange bg-transparent transition-all duration-300" style={{ top: spotlight.top, left: spotlight.left, width: spotlight.width, height: spotlight.height }} aria-hidden="true" />
        <section
          className="pointer-events-auto fixed max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-orange/40 bg-surface p-5 text-foreground shadow-2xl transition-all duration-300"
          style={{ top: cardTop, left: cardLeft, width: cardWidth }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">Guia rápido - {stepIndex + 1}/{activeSteps.length}</p>
          <h2 id="spotlight-tutorial-title" className="mt-2 text-xl font-bold">{step.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/75">{step.description}</p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <button type="button" onClick={completeTutorial} className="min-h-11 px-2 text-sm font-bold text-foreground/60 underline hover:text-foreground">Pular tutorial</button>
            <button type="button" onClick={nextStep} className="min-h-11 rounded-md bg-orange px-5 py-3 text-sm font-bold text-white hover:bg-orange-dark">{stepIndex === activeSteps.length - 1 ? 'Entendi' : 'Entendi (Próximo)'}</button>
          </div>
        </section>
      </div>
    </>,
    document.body,
  );
}
