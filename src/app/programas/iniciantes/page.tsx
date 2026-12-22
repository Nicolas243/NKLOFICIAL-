import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { getPartnerPrograms } from '@/actions/partner-programs';
import { ProgramHub } from '@/components/program-hub';
import { comparePartnerProgramRelevance } from '@/lib/partner-program-sorting';
import { absoluteSiteUrl } from '@/lib/site';

const loadPrograms = unstable_cache(
  async () => getPartnerPrograms(),
  ['program-hub-programs-v2'],
  { revalidate: 86400, tags: ['partner-programs'] },
);

export const metadata: Metadata = {
  title: 'Renda extra para iniciantes: oportunidades mais simples',
  description: 'Um caminho editorial para começar com oportunidades de renda extra de menor dificuldade.',
  alternates: { canonical: absoluteSiteUrl('/programas/iniciantes') },
};

export const revalidate = 86400;

export default async function BeginnersProgramsPage() {
  const programs = await loadPrograms();
  const selected = programs
    .filter((program) => ['fácil', 'médio'].includes(program.difficulty))
    .sort(comparePartnerProgramRelevance);

  return (
    <ProgramHub
      slug="iniciantes"
      placement="trilha_iniciantes"
      title="Por onde começar sem se perder"
      description="Este guia reúne oportunidades com entrada mais simples ou com curva de aprendizado moderada. Comece lendo as regras, teste uma tarefa pequena e não trate nenhuma remuneração como garantia."
      programs={selected}
    />
  );
}
