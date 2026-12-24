'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Store } from 'lucide-react';
import {
  buildMusicFourStoreLinks,
  type MusicStoreLink,
  type StoreKey,
} from '@/lib/music-affiliate-links';
import {
  STORE_BRAND_STYLES,
  StoreBrandIcon,
  StorePurchaseGrid,
} from '@/components/music/music-store-links';

const KNOWN_STORE_KEYS: readonly StoreKey[] = ['amazon', 'mercado_livre', 'shopee', 'ebay', 'aliexpress'];

function slugifyProductName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * CTA "Comprar" que exibe os 5 marketplaces oficiais (com logos e cores de marca)
 * usando os shortlinks diretos do mapa unificado de afiliados do Portal NKL,
 * alem da 6a opcao de lojas parceiras de musica.
 */
export function AffiliateLinks({
  links,
  productName,
  variant = 'full',
}: {
  links: Record<string, string> | null;
  productName?: string;
  /** 'full' = bloco vertical (detalhe) | 'compact' = dropdown no card do catalogo */
  variant?: 'full' | 'compact';
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || variant !== 'compact') return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  const stores = useMemo<MusicStoreLink[]>(() => {
    if (productName && productName.trim() !== '') {
      const existing: Partial<Record<StoreKey, string>> = {};
      if (links) {
        for (const key of KNOWN_STORE_KEYS) {
          const candidate = links[key];
          if (typeof candidate === 'string' && candidate.trim() !== '') {
            existing[key] = candidate.trim();
          }
        }
      }
      return buildMusicFourStoreLinks({
        name: productName,
        searchTerm: `corda violino ${productName}`,
        slug: slugifyProductName(productName),
        existingLinks: Object.keys(existing).length > 0 ? existing : undefined,
        category: 'cordas',
      });
    }

    if (!links) return [];

    return KNOWN_STORE_KEYS.filter(
      (key) => typeof links[key] === 'string' && links[key].trim() !== '',
    ).map((key) => ({
      store: key,
      label: STORE_BRAND_STYLES[key].label,
      url: links[key].trim(),
      isDirectAffiliate: true,
    }));
  }, [links, productName]);

  if (stores.length === 0) return null;

  if (variant === 'compact') {
    return (
      <div ref={containerRef} className="relative inline-block">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 rounded-md border border-neon px-3.5 py-2 text-sm font-bold text-neon transition-all hover:bg-neon hover:text-white dark:hover:text-slate-950"
        >
          <span>Comprar</span>
          {open ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
        {open && (
          <div className="absolute right-0 bottom-full z-30 mb-2 flex min-w-[235px] flex-col gap-1.5 rounded-xl border border-border bg-surface p-2 shadow-xl">
            {stores.map((entry) => {
              const brand = STORE_BRAND_STYLES[entry.store];
              return (
                <a
                  key={entry.store}
                  href={entry.url}
                  target="_blank"
                  rel={
                    entry.isDirectAffiliate
                      ? 'noopener noreferrer sponsored'
                      : 'noopener noreferrer'
                  }
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition-all ${brand.accentBg} ${brand.borderClass}`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <StoreBrandIcon store={entry.store} className="h-6 w-6 shrink-0" />
                    <span className="min-w-0">
                      <span className={`block truncate font-bold ${brand.textClass}`}>
                        {brand.label}
                      </span>
                      <span className="block text-[10px] opacity-75">
                        {entry.isDirectAffiliate ? 'Parceiro NKL' : 'Busca direta'}
                      </span>
                      {entry.warningBadge && (
                        <span
                          title="Atenção: marca frequentemente falsificada no AliExpress. Confira vendedor oficial e procedência antes de comprar."
                          className="mt-0.5 inline-flex w-fit items-center rounded border border-amber-500/50 bg-amber-500/15 px-1 py-0.5 text-[9px] font-bold uppercase text-amber-800 dark:text-amber-300"
                        >
                          {entry.warningBadge}
                        </span>
                      )}
                    </span>
                  </span>
                  <ExternalLink
                    className={`h-3.5 w-3.5 shrink-0 opacity-75 ${brand.textClass}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
            <Link
              href="/musica/parceria-lojas"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg border border-dashed border-neon/60 bg-neon/5 px-2.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-neon hover:bg-neon/10"
            >
              <Store className="h-3.5 w-3.5 shrink-0 text-neon" aria-hidden="true" />
              <span className="truncate">Comprar em lojas parceiras</span>
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center justify-center gap-2 rounded-md border border-neon py-3 font-bold text-neon transition-all hover:bg-neon hover:text-white dark:hover:text-slate-950"
      >
        <span>{open ? 'Fechar opções' : 'Comprar'}</span>
        {open ? (
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      {open && (
        <StorePurchaseGrid stores={stores} itemName={productName} layout="stack" />
      )}
    </div>
  );
}
