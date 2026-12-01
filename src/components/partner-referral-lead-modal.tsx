'use client';

import { useState, type FormEvent } from 'react';
import { submitPartnerReferralLead } from '@/actions/partner-programs';

type Props = {
  programId: string;
  programName: string;
  onClose: () => void;
};

export function PartnerReferralLeadModal({ programId, programName, onClose }: Props) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const formData = new FormData(event.currentTarget);
      await submitPartnerReferralLead(formData);
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error && err.message && !err.message.includes('Minified React error')
          ? err.message
          : 'Não foi possível enviar a indicação agora. Tente novamente em instantes.',
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" aria-label={`Indicar imóveis pelo ${programName}`}>
      <div className="w-full max-w-lg rounded-2xl border border-border bg-income-surface p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="mt-1 font-playfair text-2xl font-bold">Quero indicar imóveis</h2>
          </div>
          <button type="button" onClick={onClose} className="text-2xl opacity-60 hover:opacity-100" aria-label="Fechar">×</button>
        </div>
        {success ? (
          <div className="mt-6 space-y-4">
            <p className="text-sm leading-relaxed">Recebemos os dados autorizados. Por segurança, eles não são enviados automaticamente a um serviço externo.</p>
            <div className="flex flex-wrap gap-3">
              <a href="https://indicaai.quintoandar.com.br/convidar-amigos" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-md border border-neon px-4 py-2.5 text-sm font-bold text-neon hover:bg-neon hover:text-black">
                Abrir formulário oficial
              </a>
              <button type="button" onClick={onClose} className="rounded-md bg-neon px-4 py-2.5 text-sm font-bold text-black">Concluir</button>
            </div>
          </div>
        ) : (
          <form onSubmit={(event) => { void handleSubmit(event); }} className="mt-6 space-y-4">
            <input type="hidden" name="programId" value={programId} />
            <p className="text-sm leading-relaxed opacity-75">Conhece alguém com uma casa ou apartamento para alugar ou vender? Só informe os dados com autorização explícita da pessoa responsável.</p>
            <label className="block text-sm font-bold">Seu nome
              <input name="contactName" required maxLength={180} className="mt-1 w-full rounded-md border border-border bg-income-card px-3 py-2 font-normal" />
            </label>
            <label className="block text-sm font-bold">Telefone
              <input name="phone" required inputMode="tel" maxLength={30} placeholder="(11) 99999-9999" className="mt-1 w-full rounded-md border border-border bg-income-card px-3 py-2 font-normal" />
            </label>
            <label className="flex items-start gap-2 text-sm leading-relaxed">
              <input name="consentConfirmed" type="checkbox" required className="mt-1 h-4 w-4 accent-neon" />
              <span>Confirmo que a pessoa autorizou o armazenamento e o uso destes dados para a indicação.</span>
            </label>
            {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
            <button type="submit" disabled={pending} className="rounded-md bg-neon px-4 py-2.5 text-sm font-bold text-black disabled:opacity-50">
              {pending ? 'Enviando...' : 'Quero começar'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
