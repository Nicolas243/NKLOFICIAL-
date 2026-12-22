import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { getPartnerPrograms } from '@/actions/partner-programs';
import { ProgramHub } from '@/components/program-hub';
import { comparePartnerProgramRelevance } from '@/lib/partner-program-sorting';
import { filterProgramsForHub, getProgramHub, PROGRAM_HUBS } from '@/lib/program-hubs';
import { absoluteSiteUrl } from '@/lib/site';

const hub = getProgramHub('pesquisas-remuneradas') ?? PROGRAM_HUBS['pesquisas-remuneradas'];

const loadPrograms = unstable_cache(
  async () => getPartnerPrograms(),
  ['program-hub-programs-v2'],
  { revalidate: 86400, tags: ['partner-programs'] },
);

export const metadata: Metadata = {
  title: hub.title,
  description: hub.description,
  alternates: { canonical: absoluteSiteUrl('/programas/pesquisas-remuneradas') },
};

export const revalidate = 86400;

export default async function PaidResearchHubPage() {
  const programs = await loadPrograms();
  const filtered = filterProgramsForHub(programs, hub.slug).sort(comparePartnerProgramRelevance);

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
