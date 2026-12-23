import { NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/db';
import { partnerProgramClicks, partnerPrograms } from '@/db/schema';
import {
  resolveEffectiveMultiProjectGroup,
  type AdminSubProjectsConfig,
} from '@/lib/multi-project-programs';
import { buildPartnerOutboundUrl, sanitizeSubidToken } from '@/lib/partner-commercial';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = {
  params: Promise<{ slug: string }>;
};

function isMissingColumnError(error: unknown): boolean {
  if (!(error instanceof Error) || !('cause' in error)) return false;
  const cause = error.cause;
  return typeof cause === 'object'
    && cause !== null
    && 'code' in cause
    && cause.code === '42703';
}

export async function GET(request: Request, context: RouteContext): Promise<NextResponse> {
  const { slug } = await context.params;
  const searchParams = new URL(request.url).searchParams;
  const rawPlacement = searchParams.get('placement');
  const rawSubproject = searchParams.get('subproject');
  const subprojectId = sanitizeSubidToken(rawSubproject);
  const explicitSubid = sanitizeSubidToken(searchParams.get('subid'));

  const [program] = await db
    .select({
      id: partnerPrograms.id,
      slug: partnerPrograms.slug,
      websiteUrl: partnerPrograms.websiteUrl,
      affiliateUrl: partnerPrograms.affiliateUrl,
      subidParamName: partnerPrograms.subidParamName,
      placementSubids: partnerPrograms.placementSubids,
    })
    .from(partnerPrograms)
    .where(and(eq(partnerPrograms.slug, slug), eq(partnerPrograms.status, 'published')))
    .limit(1);

  if (!program) {
    return NextResponse.json({ error: 'program_not_found' }, { status: 404 });
  }

  let dbSubProjects: AdminSubProjectsConfig | null = null;
  if (subprojectId) {
    const [cmsRow] = await db
      .select({ subProjects: partnerPrograms.subProjects })
      .from(partnerPrograms)
      .where(eq(partnerPrograms.id, program.id))
      .limit(1)
      .catch((error: unknown) => {
        if (!isMissingColumnError(error)) throw error;
        return [] as Array<{ subProjects: AdminSubProjectsConfig | null }>;
      });
    dbSubProjects = cmsRow?.subProjects ?? null;
  }

  const effectiveGroup = subprojectId
    ? resolveEffectiveMultiProjectGroup(program.slug, dbSubProjects)
    : null;
  const matchedSubproject = subprojectId && effectiveGroup
    ? effectiveGroup.items.find((item) => item.id === subprojectId) ?? null
    : null;

  const placement = matchedSubproject
    ? (sanitizeSubidToken(rawPlacement) ?? 'subprojeto')
    : (sanitizeSubidToken(rawPlacement) ?? 'external');

  const destination = matchedSubproject
    ? buildPartnerOutboundUrl({
      baseUrl: matchedSubproject.href,
      subidParamName: program.subidParamName,
      placementSubids: {},
      placement,
      fallbackSubid: explicitSubid ?? sanitizeSubidToken(matchedSubproject.subid || matchedSubproject.trackingId || matchedSubproject.id),
    })
    : buildPartnerOutboundUrl({
      baseUrl: program.affiliateUrl?.trim() || program.websiteUrl,
      subidParamName: program.subidParamName,
      placementSubids: program.placementSubids,
      placement,
      fallbackSubid: explicitSubid,
    });

  try {
    await db.insert(partnerProgramClicks).values({
      programId: program.id,
      programSlug: program.slug,
      placement,
      subid: destination.subid,
      targetUrl: destination.url,
    });
  } catch (error) {
    console.warn(
      '[PROGRAM_GO] Falha não bloqueante ao registrar clique de saída:',
      error instanceof Error ? error.message : 'erro desconhecido',
    );
  }

  return NextResponse.redirect(destination.url, {
    status: 302,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
