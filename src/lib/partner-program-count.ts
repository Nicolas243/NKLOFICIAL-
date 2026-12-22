import { unstable_cache } from 'next/cache';
import { count, eq } from 'drizzle-orm';
import { db } from '@/db';
import { partnerPrograms } from '@/db/schema';
import { PARTNER_PROGRAM_SLUGS } from '@/lib/partner-program-catalog';

export const getPublishedPartnerProgramCount = unstable_cache(
  async (): Promise<number> => {
    try {
      const [row] = await db
        .select({ value: count() })
        .from(partnerPrograms)
        .where(eq(partnerPrograms.status, 'published'));
      const total = Number(row?.value ?? 0);
      return Number.isFinite(total) && total > 0 ? total : PARTNER_PROGRAM_SLUGS.length;
    } catch {
      return PARTNER_PROGRAM_SLUGS.length;
    }
  },
  ['published-partner-programs-count'],
  { revalidate: 86400, tags: ['partner-programs'] },
);
