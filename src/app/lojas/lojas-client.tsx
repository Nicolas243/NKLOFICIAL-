'use client';

import { useCallback } from 'react';
import { BusinessCard } from '@/components/directory/business-card';
import { useDirectoryInstrumentFilter } from '@/components/directory/instrument-directory-filter';
import type { DirectoryCard } from '@/actions/directory';

export function LojasDirectoryClient({
  stores,
}: {
  stores: ReadonlyArray<DirectoryCard>;
}) {
  const getText = useCallback(
    (store: DirectoryCard) =>
      `${store.instrumentTypes ?? ''} ${store.bio ?? ''}`,
    [],
  );

  const {
    activeChoice,
    visibleItems,
    totalCount,
    filteredCount,
    fallbackActive,
    handleChoiceChange,
    InstrumentFilterBar,
  } = useDirectoryInstrumentFilter(stores, getText);

  return (
    <>
      <InstrumentFilterBar
        value={activeChoice}
        totalCount={totalCount}
        filteredCount={filteredCount}
        fallbackActive={fallbackActive}
        onChange={handleChoiceChange}
      />

      {visibleItems.length > 0 ? (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((store) => (
            <BusinessCard
              key={store.id}
              name={store.name}
              specialty={store.instrumentTypes ?? 'Instrumentos e acessórios'}
              location={
                store.city && store.state
                  ? `${store.city} · ${store.state}`
                  : store.city ?? store.state ?? 'Atendimento nacional'
              }
              avatarUrl={store.imageUrl}
              contactUrl="/contatos"
              reportTargetType="store"
              reportTargetId={store.id}
            />
          ))}
        </section>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-surface/50 p-12 text-center text-neutral-400">
          <p className="mb-2 text-lg font-medium">Diretório em sincronização</p>
          <p>
            Nenhuma loja encontrada no momento. Novos estabelecimentos estarão
            disponíveis em breve.
          </p>
        </div>
      )}
    </>
  );
}
