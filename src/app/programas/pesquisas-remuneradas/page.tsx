import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { getPartnerPrograms } from '@/actions/partner-programs';
import { ProgramHub } from '@/components/program-hub';
import { getCommercialPriority } from '@/lib/partner-commercial';
import { filterProgramsForHub, getProgramHub, PROGRAM_HUBS } from '@/lib/program-hubs';
import { absoluteSiteUrl } from '@/lib/site';

const hub = getProgramHub('pesquisas-remuneradas') ?? PROGRAM_HUBS['pesquisas-remuneradas'];

const loadPrograms = unstable_cache(
  async () => getPartnerPrograms(),
  ['program-hub-programs'],
  { revalidate: 300 },
);

export const metadata: Metadata = {
  title: hub.title,
  description: hub.description,
  alternates: { canonical: absoluteSiteUrl('/programas/pesquisas-remuneradas') },
};

export const revalidate = 300;

export default async function PaidResearchHubPage() {
  const programs = await loadPrograms();
  const filtered = filterProgramsForHub(programs, hub.slug).sort((left, right) => {
    const priorityDiff = getCommercialPriority(left.commercialStatus) - getCommercialPriority(right.commercialStatus);
    if (priorityDiff !== 0) return priorityDiff;
    return right.finalRating - left.finalRating || left.name.localeCompare(right.name, 'pt-BR');
  });

  return (
    <ProgramHub
      slug={hub.slug}
      placement="renda_extra_pesquisas"
      title={hub.title}
      description={hub.description}
      intro={hub.intro}
      criteria={hub.criteria}
      relatedHubs={hub.relatedHubs.map((slug) => PROGRAM_HUBS[slug])}
      programs={filtered}
    />
  );
}
