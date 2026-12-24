'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Store } from 'lucide-react';
import type { MusicStoreLink, StoreKey } from '@/lib/music-affiliate-links';

const STORE_DISPLAY_ORDER: readonly StoreKey[] = ['amazon', 'mercado_livre', 'shopee', 'ebay', 'aliexpress'];

const STORE_SHORT_LABELS: Record<StoreKey, string> = {
  amazon: 'Amazon',
  mercado_livre: 'Mercado Livre',
  shopee: 'Shopee',
  ebay: 'eBay',
  aliexpress: 'AliExpress',
};

function getOrderedStores(
  stores: ReadonlyArray<MusicStoreLink>,
): MusicStoreLink[] {
  return STORE_DISPLAY_ORDER.map((storeKey) =>
    stores.find((entry) => entry.store === storeKey),
  ).filter((entry): entry is MusicStoreLink => Boolean(entry));
}

export const STORE_BRAND_STYLES: Record<
  StoreKey,
  {
    label: string;
    accentBg: string;
    borderClass: string;
    badgeClass: string;
    textClass: string;
  }
> = {
  amazon: {
    label: 'Amazon Brasil',
    accentBg:
      'bg-[#FF9900]/10 hover:bg-[#FF9900]/20 dark:bg-[#FF9900]/15 dark:hover:bg-[#FF9900]/25',
    borderClass:
      'border-[#FF9900]/55 hover:border-[#FF9900] dark:border-[#FF9900]/45 dark:hover:border-[#FF9900]',
    badgeClass: 'bg-[#131921] text-[#FF9900]',
    textClass: 'text-[#8A5200] dark:text-[#FFB84D]',
  },
  mercado_livre: {
    label: 'Mercado Livre',
    accentBg:
      'bg-[#FFE600]/25 hover:bg-[#FFE600]/40 dark:bg-[#FFE600]/12 dark:hover:bg-[#FFE600]/22',
    borderClass:
      'border-[#2D3277]/40 hover:border-[#2D3277] dark:border-[#FFE600]/50 dark:hover:border-[#FFE600]',
    badgeClass: 'bg-[#FFE600] text-[#2D3277]',
    textClass: 'text-[#2D3277] dark:text-[#FFE600]',
  },
  shopee: {
    label: 'Shopee Brasil',
    accentBg:
      'bg-[#EE4D2D]/10 hover:bg-[#EE4D2D]/18 dark:bg-[#EE4D2D]/15 dark:hover:bg-[#EE4D2D]/25',
    borderClass:
      'border-[#EE4D2D]/45 hover:border-[#EE4D2D] dark:border-[#EE4D2D]/50 dark:hover:border-[#EE4D2D]',
    badgeClass: 'bg-[#EE4D2D] text-white',
    textClass: 'text-[#B73318] dark:text-[#FF856B]',
  },
  ebay: {
    label: 'eBay',
    accentBg:
      'bg-[#0064D2]/10 hover:bg-[#0064D2]/18 dark:bg-[#0064D2]/15 dark:hover:bg-[#0064D2]/25',
    borderClass:
      'border-[#0064D2]/40 hover:border-[#0064D2] dark:border-[#0064D2]/50 dark:hover:border-[#3B82F6]',
    badgeClass: 'bg-white text-[#0064D2] border border-slate-200',
    textClass: 'text-[#004A9E] dark:text-[#60A5FA]',
  },
  aliexpress: {
    label: 'AliExpress',
    accentBg:
      'bg-[#E62E04]/10 hover:bg-[#E62E04]/18 dark:bg-[#E62E04]/15 dark:hover:bg-[#E62E04]/25',
    borderClass:
      'border-[#E62E04]/45 hover:border-[#E62E04] dark:border-[#FF4747]/50 dark:hover:border-[#FF4747]',
    badgeClass: 'bg-[#E62E04] text-white',
    textClass: 'text-[#B52303] dark:text-[#FF7A5C]',
  },
};

export function StoreBrandIcon({
  store,
  className = 'h-7 w-7',
}: {
  store: StoreKey;
  className?: string;
}) {
  if (store === 'amazon') {
    return (
      <svg
        viewBox="0 0 32 32"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="32" height="32" rx="7" fill="#131921" />
        <text
          x="16"
          y="19"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="700"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          a
        </text>
        <path
          d="M7.5 22.2c4.4 3.4 12.1 3.6 16.9.2"
          fill="none"
          stroke="#FF9900"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M22.4 20.8l2.5 1.1-1.3 2.5"
          fill="none"
          stroke="#FF9900"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (store === 'mercado_livre') {
    return (
      <svg
        viewBox="0 0 32 32"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="32" height="32" rx="7" fill="#FFE600" />
        <ellipse
          cx="16"
          cy="16"
          rx="11.5"
          ry="8.2"
          fill="none"
          stroke="#2D3277"
          strokeWidth="2"
        />
        <path
          d="M9.5 16.2c2-2.2 4.2-2.2 6.5 0s4.5 2.2 6.5 0"
          fill="none"
          stroke="#2D3277"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="13.2" r="1.4" fill="#2D3277" />
      </svg>
    );
  }

  if (store === 'shopee') {
    return (
      <svg
        viewBox="0 0 32 32"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="32" height="32" rx="7" fill="#EE4D2D" />
        <path
          d="M11.6 12V9.8a4.4 4.4 0 0 1 8.8 0V12"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8.5 11.8h15l-1 13.1a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8l-1-13.1Z"
          fill="#FFFFFF"
        />
        <path
          d="M18.4 16.2c-.6-.7-1.4-1-2.4-1-1.3 0-2.2.6-2.2 1.5 0 1 .9 1.3 2.3 1.6 1.6.4 2.7.9 2.7 2.4 0 1.6-1.3 2.6-3.1 2.6-1.4 0-2.5-.5-3.2-1.4"
          fill="none"
          stroke="#EE4D2D"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (store === 'aliexpress') {
    return (
      <svg
        viewBox="0 0 32 32"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="32" height="32" rx="7" fill="#E62E04" />
        <path
          d="M11.5 11.5V9.8a4.5 4.5 0 0 1 9 0v1.7"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8.5 11.5h15l-1.1 13.1a2 2 0 0 1-2 1.8h-8.8a2 2 0 0 1-2-1.8L8.5 11.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M12.4 17.5c1.8 1.9 5.4 1.9 7.2 0"
          fill="none"
          stroke="#E62E04"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        width="31"
        height="31"
        x="0.5"
        y="0.5"
        rx="6.5"
        fill="#FFFFFF"
        stroke="#CBD5E1"
      />
      <text
        x="16"
        y="19.5"
        textAnchor="middle"
        fontSize="10.2"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="-0.5"
      >
        <tspan fill="#E53238">e</tspan>
        <tspan fill="#0064D2">b</tspan>
        <tspan fill="#F5AF02">a</tspan>
        <tspan fill="#86B817">y</tspan>
      </text>
    </svg>
  );
}

export function PartnerMusicStoresDrawer({
  itemName,
  compact = false,
}: {
  itemName?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`group flex w-full items-center justify-between gap-2.5 rounded-xl border border-dashed border-neon/60 bg-neon/5 text-left transition-colors hover:border-neon hover:bg-neon/10 ${
          compact ? 'px-3 py-2 text-xs' : 'px-3.5 py-2.5 text-sm'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span
            className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-neon/40 bg-background text-neon ${
              compact ? 'h-6 w-6' : 'h-7 w-7'
            }`}
          >
            <Store className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-foreground">
              Comprar em lojas parceiras
            </span>
            <span className="block text-[11px] font-medium opacity-70">
              Sem exclusividade — espaço aberto para lojas
            </span>
          </span>
        </span>
        <span className="shrink-0 text-neon">
          {open ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {open && (
        <div className="rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed shadow-sm">
          <p className="text-foreground/90">
            {itemName
              ? `As lojas de música parceiras aprovadas que ofertarem ${itemName} aparecerão listadas lado a lado neste espaço à medida que novas parcerias forem ativadas.`
              : 'As lojas de música parceiras aprovadas aparecerão listadas lado a lado neste espaço à medida que novas parcerias forem ativadas.'}
          </p>
          <p className="mt-2 text-foreground/75">
            Transparência: o espaço não é exclusivo — outras lojas aprovadas pelo Portal NKL também podem aparecer aqui lado a lado com o mesmo padrão editorial.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              href="/musica/parceria-lojas"
              className="inline-flex min-h-9 items-center justify-center rounded-lg bg-neon px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90 dark:text-slate-950"
            >
              Sua loja de música aqui — Quero ser parceiro
            </Link>
            <Link
              href="/musica/parceria-lojas/contrato"
              className="inline-flex min-h-9 items-center justify-center rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-neon hover:text-neon"
            >
              Ler contrato
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function StorePurchaseGrid({
  stores,
  itemName,
  layout = 'grid',
}: {
  stores: ReadonlyArray<MusicStoreLink>;
  itemName?: string;
  layout?: 'grid' | 'stack';
}) {
  const orderedStores = getOrderedStores(stores);
  const isStack = layout === 'stack';
  const hasWarningBadge = orderedStores.some((entry) =>
    Boolean(entry.warningBadge),
  );

  return (
    <div className="flex flex-col gap-2">
      <div
        className={
          isStack
            ? `flex flex-col gap-2.5${hasWarningBadge ? ' pt-2' : ''}`
            : `grid grid-cols-2 sm:grid-cols-5 gap-1.5${hasWarningBadge ? ' pt-2.5' : ''}`
        }
      >
        {orderedStores.map((entry) => (
          <StorePurchaseButton key={entry.store} entry={entry} />
        ))}
      </div>
      <PartnerMusicStoresDrawer itemName={itemName} compact={true} />
    </div>
  );
}

function StorePurchaseButton({ entry }: { entry: MusicStoreLink }) {
  const brand = STORE_BRAND_STYLES[entry.store];

  return (
    <a
      href={entry.url}
      target="_blank"
      rel={
        entry.isDirectAffiliate
          ? 'noopener noreferrer sponsored'
          : 'noopener noreferrer'
      }
      className={`group relative flex min-w-0 items-center justify-between gap-1 rounded-lg border px-2 py-1.5 transition-all ${brand.accentBg} ${brand.borderClass}`}
    >
      {entry.warningBadge && (
        <span className="absolute -top-2.5 right-1 z-10 rounded bg-surface">
          <span
            title="Atenção: marca frequentemente falsificada no AliExpress. Confira vendedor oficial e procedência antes de comprar."
            data-testid="aliexpress-warning-badge"
            className="pointer-events-auto inline-flex items-center whitespace-nowrap rounded border border-amber-500/50 bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wide text-amber-800 dark:text-amber-300"
          >
            {entry.warningBadge}
          </span>
        </span>
      )}
      <span className="flex min-w-0 items-center gap-1.5">
        <StoreBrandIcon store={entry.store} className="h-5 w-5 shrink-0" />
        <span className="min-w-0">
          <span
            className={`block truncate text-xs font-bold leading-tight ${brand.textClass}`}
          >
            {STORE_SHORT_LABELS[entry.store]}
          </span>
          <span
            className={`mt-0.5 inline-flex items-center rounded px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
              entry.isDirectAffiliate
                ? brand.badgeClass
                : 'border border-border bg-background/80 text-foreground/75'
            }`}
          >
            {entry.isDirectAffiliate ? 'Parceiro NKL' : 'Busca direta'}
          </span>
        </span>
      </span>
      <ExternalLink
        className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${brand.textClass}`}
        aria-hidden="true"
      />
    </a>
  );
}

export function CompactStoreRow({
  stores,
}: {
  stores: ReadonlyArray<MusicStoreLink>;
}) {
  const orderedStores = getOrderedStores(stores);
  const hasWarningBadge = orderedStores.some((entry) =>
    Boolean(entry.warningBadge),
  );

  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-5 gap-1.5${hasWarningBadge ? ' pt-2.5' : ''}`}
    >
      {orderedStores.map((entry) => (
        <StorePurchaseButton key={entry.store} entry={entry} />
      ))}
    </div>
  );
}
