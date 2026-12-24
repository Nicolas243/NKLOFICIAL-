import { db } from '@/db';
import { musicItemSuggestions } from '@/db/schema';
import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';

const suggestionBodySchema = z.object({
  tab: z.string().trim().min(1).max(64),
  instrument: z.string().trim().min(1).max(40),
  itemName: z.string().trim().min(1).max(180),
  brand: z.string().trim().max(120).optional(),
  estimatedPrice: z.string().trim().max(80).optional(),
  referenceUrl: z
    .string()
    .trim()
    .max(2048)
    .optional()
    .superRefine((value, context) => {
      if (!value) return;
      try {
        const parsedUrl = new URL(value);
        if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'O link deve começar com http:// ou https://.',
          });
        }
      } catch {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Informe um link válido.',
        });
      }
    }),
  notes: z.string().trim().max(4000).optional(),
});

function getPostgresCode(error: unknown): string | null {
  if (!error || typeof error !== 'object') return null;
  const direct = (error as { code?: unknown }).code;
  if (typeof direct === 'string') return direct;
  const cause = (error as { cause?: unknown }).cause;
  if (cause && typeof cause === 'object') {
    const nested = (cause as { code?: unknown }).code;
    if (typeof nested === 'string') return nested;
  }
  return null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'O corpo da solicitação não é um JSON válido.' }, { status: 400 });
  }

  const parsedBody = suggestionBodySchema.safeParse(body);
  if (!parsedBody.success) {
    return Response.json(
      { ok: false, error: 'Os dados da sugestão são inválidos.', details: parsedBody.error.flatten() },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const suggestion = parsedBody.data;

  try {
    const [created] = await db
      .insert(musicItemSuggestions)
      .values({
        userId: user?.id ?? null,
        tab: suggestion.tab,
        instrument: suggestion.instrument,
        itemName: suggestion.itemName,
        brand: suggestion.brand || null,
        estimatedPrice: suggestion.estimatedPrice || null,
        referenceUrl: suggestion.referenceUrl || null,
        notes: suggestion.notes || null,
        status: 'pending',
      })
      .returning({ id: musicItemSuggestions.id });

    return Response.json({ ok: true, id: created.id }, { status: 201 });
  } catch (error) {
    if (getPostgresCode(error) === '42P01') {
      return Response.json(
        { ok: false, error: 'O recebimento de sugestões estará disponível após a migração do banco.' },
        { status: 503 },
      );
    }
    console.error('Failed to save community music suggestion.');
    return Response.json({ ok: false, error: 'Não foi possível registrar a sugestão.' }, { status: 500 });
  }
}
