-- Migration 0061: Admin CMS overrides for partner_programs
-- Adds beginner recommendation override, device profile override, and editable sub-projects.
-- Also performs a non-destructive backfill of the 7 default placement SubIDs.

ALTER TABLE public.partner_programs
  ADD COLUMN IF NOT EXISTS is_beginner_recommended boolean;

ALTER TABLE public.partner_programs
  ADD COLUMN IF NOT EXISTS device_profile jsonb;

ALTER TABLE public.partner_programs
  ADD COLUMN IF NOT EXISTS sub_projects jsonb;

UPDATE public.partner_programs
SET placement_subids = '{"renda_extra_pesquisas":"nkl_pesquisas","trilha_iniciantes":"nkl_iniciantes","renda_extra_catalogo":"nkl_catalogo","renda_extra_ficha":"nkl_ficha","whatsapp_pdf":"nkl_pdf_whatsapp","paid_pdf":"nkl_pdf_pago","threads":"nkl_threads"}'::jsonb || COALESCE(placement_subids, '{}'::jsonb),
    updated_at = NOW()
WHERE placement_subids IS NULL
   OR NOT (placement_subids ?& array[
     'renda_extra_pesquisas',
     'trilha_iniciantes',
     'renda_extra_catalogo',
     'renda_extra_ficha',
     'whatsapp_pdf',
     'paid_pdf',
     'threads'
   ]);
