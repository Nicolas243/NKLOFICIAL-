import { NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/db';
import { partnerProgramClicks, partnerPrograms } from '@/db/schema';
import { buildPartnerOutboundUrl, sanitizeSubidToken } from '@/lib/partner-commercial';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(request: Request, context: RouteContext): Promise<NextResponse> {
  const { slug } = await context.params;
  const searchParams = new URL(request.url).searchParams;
  const rawPlacement = searchParams.get('placement');
  const placement = sanitizeSubidToken(rawPlacement) ?? 'external';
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

  const baseUrl = program.affiliateUrl?.trim() || program.websiteUrl;
  const destination = buildPartnerOutboundUrl({
    baseUrl,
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
