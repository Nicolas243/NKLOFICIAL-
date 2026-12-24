'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import {
  moderateMusicItemSuggestionAction,
  type AdminMusicChartSummary,
  type AdminMusicItemSuggestion,
} from '@/actions/admin-music';

type Props = {
  suggestions: AdminMusicItemSuggestion[];
  communityChartSummary: AdminMusicChartSummary[];
  pendingMigration: boolean;
};

const buttonClass =
  'min-h-10 rounded-lg border border-border px-3 py-2 text-sm font-semibold transition hover:border-neon focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon disabled:cursor-not-allowed disabled:opacity-50';

export function MusicModerationQueue({
  suggestions,
  communityChartSummary,
  pendingMigration,
}: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState('');

  function moderate(id: string, status: 'approved' | 'rejected') {
    setFeedback('');
    startTransition(async () => {
      const result = await moderateMusicItemSuggestionAction(id, status);
      setFeedback(result.ok ? result.message : result.error);
      if (result.ok) router.refresh();
    });
  }

  return (
    <section className="space-y-6 rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <div>
        <h2 className="font-playfair text-2xl font-bold">
          Sugestões de Itens Musicais Pendentes
        </h2>
        <p className="mt-1 text-sm opacity-70">
          Revise as contribuições enviadas pela comunidade antes de incluí-las no catálogo.
        </p>
      </div>

      {pendingMigration && (
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm">
          As tabelas de sugestões e votos ainda não estão disponíveis. A migração do banco está pendente.
        </p>
      )}
      {feedback && (
        <p role="status" className="rounded-lg border border-border p-3 text-sm">
          {feedback}
        </p>
      )}

      {suggestions.length === 0 ? (
        <p className="rounded-lg border border-border p-4 text-sm opacity-70">
          Não há sugestões pendentes.
        </p>
      ) : (
        <ul className="space-y-3">
          {suggestions.map((suggestion) => (
            <li key={suggestion.id} className="rounded-xl border border-border p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <h3 className="font-semibold">{suggestion.itemName}</h3>
                  <p className="text-sm opacity-75">
                    {suggestion.tab} · {suggestion.instrument}
                    {suggestion.brand ? ` · ${suggestion.brand}` : ''}
                    {suggestion.estimatedPrice ? ` · ${suggestion.estimatedPrice}` : ''}
                  </p>
                  {suggestion.notes && (
                    <p className="whitespace-pre-wrap text-sm opacity-80">{suggestion.notes}</p>
                  )}
                  {suggestion.referenceUrl && (
                    <a
                      className="block break-all text-sm text-neon underline"
                      href={suggestion.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Abrir referência
                    </a>
                  )}
                  <p className="text-xs opacity-60">
                    Enviada em {new Date(suggestion.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    className={buttonClass}
                    type="button"
                    disabled={isPending}
                    onClick={() => moderate(suggestion.id, 'approved')}
                  >
                    Aprovar
                  </button>
                  <button
                    className={buttonClass}
                    type="button"
                    disabled={isPending}
                    onClick={() => moderate(suggestion.id, 'rejected')}
                  >
                    Rejeitar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="space-y-3 border-t border-border pt-5">
        <div>
          <h2 className="font-playfair text-xl font-bold">
            Média de Posicionamentos da Comunidade
          </h2>
          <p className="text-sm opacity-70">Itens com mais votos, agrupados por aba e instrumento.</p>
        </div>
        {communityChartSummary.length === 0 ? (
          <p className="rounded-lg border border-border p-4 text-sm opacity-70">
            Ainda não há posicionamentos registrados.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-background/60 text-xs uppercase tracking-wide opacity-70">
                <tr>
                  <th className="p-3">Aba</th>
                  <th className="p-3">Instrumento</th>
                  <th className="p-3">Item</th>
                  <th className="p-3 text-right">Média X</th>
                  <th className="p-3 text-right">Média Y</th>
                  <th className="p-3 text-right">Votos</th>
                </tr>
              </thead>
              <tbody>
                {communityChartSummary.map((item) => (
                  <tr
                    key={`${item.tab}:${item.instrument}:${item.itemId}`}
                    className="border-t border-border"
                  >
                    <td className="p-3">{item.tab}</td>
                    <td className="p-3">{item.instrument}</td>
                    <td className="max-w-64 truncate p-3" title={item.itemId}>
                      {item.itemId}
                    </td>
                    <td className="p-3 text-right">{item.avgX.toFixed(2)}</td>
                    <td className="p-3 text-right">{item.avgY.toFixed(2)}</td>
                    <td className="p-3 text-right">{item.voteCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
