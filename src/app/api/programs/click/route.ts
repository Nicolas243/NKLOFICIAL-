import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/db';
import { partnerProgramClicks, partnerPrograms } from '@/db/schema';

export const runtime = 'nodejs';

const clickSchema = z.object({
  programId: z.string().uuid().optional(),
  programSlug: z.string().trim().min(1).max(120),
  placement: z.string().trim().min(1).max(80).default('unknown'),
  subid: z.string().trim().max(120).nullish(),
  targetUrl: z
    .string()
    .trim()
    .min(1)
    .max(2048)
    .refine((value) => value.startsWith('https://') || value.startsWith('http://'), {
      message: 'URL de destino inválida.',
    }),
});

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const rawBody: unknown = await request.json().catch(() => null);
    const parsed = clickSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'invalid_click_payload' }, { status: 400 });
    }

    const { programSlug, placement, subid, targetUrl } = parsed.data;
    let resolvedProgramId = parsed.data.programId;

    if (!resolvedProgramId) {
      const [row] = await db
        .select({ id: partnerPrograms.id })
        .from(partnerPrograms)
        .where(eq(partnerPrograms.slug, programSlug))
        .limit(1);

      if (!row) {
        return NextResponse.json({ ok: false, error: 'program_not_found' }, { status: 404 });
      }
      resolvedProgramId = row.id;
    }

    await db.insert(partnerProgramClicks).values({
      programId: resolvedProgramId,
      programSlug,
      placement,
      subid: subid || null,
      targetUrl,
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.warn(
      '[PROGRAM_CLICK] Falha não bloqueante ao registrar clique:',
      error instanceof Error ? error.message : 'erro desconhecido',
    );
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
