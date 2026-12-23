'use client';

import { useCallback } from 'react';
import { BusinessCard } from '@/components/directory/business-card';
import { useDirectoryInstrumentFilter } from '@/components/directory/instrument-directory-filter';
import type { ProfessorCard } from '@/actions/directory';

export function ProfessorsDirectoryClient({
  profiles,
}: {
  profiles: ReadonlyArray<ProfessorCard>;
}) {
  const getText = useCallback(
    (professor: ProfessorCard) =>
      `${professor.instrumento ?? ''} ${professor.bio ?? ''}`,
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
  } = useDirectoryInstrumentFilter(profiles, getText);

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
          {visibleItems.map((professor) => (
            <BusinessCard
              key={professor.id}
              name={professor.name}
              specialty={professor.instrumento ?? 'Aulas de música'}
              location={
                professor.city && professor.state
                  ? `${professor.city} · ${professor.state}`
                  : professor.city ?? professor.state ?? 'Atendimento online'
              }
              contactUrl={
                professor.id.startsWith('demo-')
                  ? '/contatos'
                  : `/professores/${professor.id}`
              }
              reportTargetType="teacher"
              reportTargetId={professor.id}
            />
          ))}
        </section>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-surface/50 p-12 text-center text-neutral-400">
          <p className="mb-2 text-lg font-medium">Diretório em sincronização</p>
          <p>
            Nenhum professor encontrado no momento. Novos perfis estarão
            disponíveis em breve.
          </p>
        </div>
      )}
    </>
  );
}
