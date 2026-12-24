import { and, eq, sql } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/db';
import { musicChartPositionVotes } from '@/db/schema';
import { createClient } from '@/lib/supabase/server';

const chartQuerySchema = z.object({
  tab: z.string().trim().min(1).max(64),
  instrument: z.string().trim().min(1).max(40),
});

const chartVoteSchema = z.object({
  itemId: z.string().trim().min(1).max(160),
  x: z.number().finite().min(0).max(100),
  y: z.number().finite().min(0).max(100),
});

const chartVotesBodySchema = z
  .object({
    tab: z.string().trim().min(1).max(64),
    instrument: z.string().trim().min(1).max(40),
    votes: z.array(chartVoteSchema).max(200),
  })
  .superRefine(({ votes }, context) => {
    const seen = new Set<string>();
    for (const [index, vote] of votes.entries()) {
      if (seen.has(vote.itemId)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['votes', index, 'itemId'],
          message: 'Cada item pode aparecer apenas uma vez.',
        });
      }
      seen.add(vote.itemId);
    }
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

async function getAverages(tab: string, instrument: string) {
  const rows = await db
    .select({
      itemId: musicChartPositionVotes.itemId,
      avgX: sql<string>`avg(${musicChartPositionVotes.x})`,
      avgY: sql<string>`avg(${musicChartPositionVotes.y})`,
      count: sql<number>`count(*)::int`,
    })
    .from(musicChartPositionVotes)
    .where(
      and(
        eq(musicChartPositionVotes.tab, tab),
        eq(musicChartPositionVotes.instrument, instrument),
      ),
    )
    .groupBy(musicChartPositionVotes.itemId);

  return Object.fromEntries(
    rows.map((row) => [
      row.itemId,
      { avgX: Number(row.avgX), avgY: Number(row.avgY), count: Number(row.count) },
    ]),
  );
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsedQuery = chartQuerySchema.safeParse({
    tab: url.searchParams.get('tab'),
    instrument: url.searchParams.get('instrument'),
  });

  if (!parsedQuery.success) {
    return Response.json({ ok: false, error: 'Informe uma aba e um instrumento válidos.' }, { status: 400 });
  }

  try {
    const { tab, instrument } = parsedQuery.data;
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const [averages, voteRows] = await Promise.all([
      getAverages(tab, instrument),
      user?.id
        ? db
            .select({
              itemId: musicChartPositionVotes.itemId,
              x: musicChartPositionVotes.x,
              y: musicChartPositionVotes.y,
            })
            .from(musicChartPositionVotes)
            .where(
              and(
                eq(musicChartPositionVotes.userId, user.id),
                eq(musicChartPositionVotes.tab, tab),
                eq(musicChartPositionVotes.instrument, instrument),
              ),
            )
        : Promise.resolve([]),
    ]);

    const userVotes = Object.fromEntries(
      voteRows.map((vote) => [vote.itemId, { x: Number(vote.x), y: Number(vote.y) }]),
    );

    return Response.json({ ok: true, averages, userVotes });
  } catch (error) {
    if (getPostgresCode(error) === '42P01') {
      return Response.json({
        ok: true,
        averages: {},
        userVotes: {},
        pendingMigration: true,
      });
    }
    console.error('Failed to retrieve community chart votes.');
    return Response.json({ ok: false, error: 'Não foi possível carregar as posições da comunidade.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.id) {
    return Response.json({ ok: false, error: 'É necessário entrar na sua conta para votar.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'O corpo da solicitação não é um JSON válido.' }, { status: 400 });
  }

  const parsedBody = chartVotesBodySchema.safeParse(body);
  if (!parsedBody.success) {
    return Response.json(
      { ok: false, error: 'Os votos enviados são inválidos.', details: parsedBody.error.flatten() },
      { status: 400 },
    );
  }

  const { tab, instrument, votes } = parsedBody.data;
  try {
    if (votes.length > 0) {
      await db
        .insert(musicChartPositionVotes)
        .values(
          votes.map((vote) => ({
            userId: user.id,
            tab,
            instrument,
            itemId: vote.itemId,
            x: vote.x.toFixed(2),
            y: vote.y.toFixed(2),
            updatedAt: new Date(),
          })),
        )
        .onConflictDoUpdate({
          target: [
            musicChartPositionVotes.userId,
            musicChartPositionVotes.tab,
            musicChartPositionVotes.instrument,
            musicChartPositionVotes.itemId,
          ],
          set: {
            x: sql`excluded.x`,
            y: sql`excluded.y`,
            updatedAt: new Date(),
          },
        });
    }

    const averages = await getAverages(tab, instrument);
    return Response.json({ ok: true, averages });
  } catch (error) {
    if (getPostgresCode(error) === '42P01') {
      return Response.json(
        { ok: false, error: 'A tabela de votos ainda não está disponível.', pendingMigration: true },
        { status: 503 },
      );
    }
    console.error('Failed to save community chart votes.');
    return Response.json({ ok: false, error: 'Não foi possível salvar os votos.' }, { status: 500 });
  }
}
