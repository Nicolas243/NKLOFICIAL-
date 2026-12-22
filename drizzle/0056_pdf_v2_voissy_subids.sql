-- Migration 0056: Adiciona SubIDs de PDF compartilhavel v2, PDF pago v2 e Threads na Voissy
-- Permite que os PDFs v2 usem /api/programs/go/<slug>?placement=whatsapp_pdf|paid_pdf sem precisar regerar PDF ao ativar novas parcerias.

UPDATE public.partner_programs
SET placement_subids = COALESCE(placement_subids, '{}'::jsonb) || jsonb_build_object(
  'whatsapp_pdf', 'nkl_pdf_whatsapp',
  'paid_pdf', 'nkl_pdf_pago',
  'threads', 'nkl_threads'
)
WHERE slug = 'voissy';
