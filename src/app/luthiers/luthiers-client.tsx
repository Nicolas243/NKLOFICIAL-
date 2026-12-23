'use client';

import { useCallback } from 'react';
import { DirectoryCardView } from '@/components/directory-card';
import { useDirectoryInstrumentFilter } from '@/components/directory/instrument-directory-filter';
import type { DirectoryCard } from '@/actions/directory';

export function LuthiersDirectoryClient({
  directory,
  isAuthenticated,
  favoriteIds,
  favoriteAction,
}: {
  directory: ReadonlyArray<DirectoryCard>;
  isAuthenticated: boolean;
  favoriteIds: ReadonlyArray<string>;
  favoriteAction: (id: string) => Promise<void>;
}) {
  const getText = useCallback(
    (luthier: DirectoryCard) =>
      `${luthier.instrumentTypes ?? ''} ${luthier.bio ?? ''}`,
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
  } = useDirectoryInstrumentFilter(directory, getText);

  const favSet = new Set(favoriteIds);

  return (
    <>
      <InstrumentFilterBar
        value={activeChoice}
        totalCount={totalCount}
        filteredCount={filteredCount}
        fallbackActive={fallbackActive}
        onChange={handleChoiceChange}
      />

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleItems.map((luthier) => (
          <DirectoryCardView
            key={luthier.id}
            item={luthier}
            isAuthenticated={isAuthenticated}
            profileHref={`/luthiers/${luthier.id}`}
            favorite={{
              action: favoriteAction,
              initialSaved: favSet.has(luthier.id),
            }}
          />
        ))}
      </section>
    </>
  );
}
