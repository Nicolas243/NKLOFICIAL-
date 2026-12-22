-- Migration 0057: Activate affiliate links for Whop, OpusClip, Make.com, and Flambra

UPDATE public.partner_programs
SET
  commercial_status = 'affiliate_active',
  affiliate_url = 'https://whop.com/c/content-rewards/?a=nicolassantos3555',
  updated_at = now()
WHERE slug = 'clipping-videos-remunerado';

UPDATE public.partner_programs
SET
  commercial_status = 'affiliate_active',
  affiliate_url = 'https://opus.pro/?via=nicolasf5',
  updated_at = now()
WHERE slug = 'edicao-cortes-virais-ia';

UPDATE public.partner_programs
SET
  commercial_status = 'affiliate_active',
  affiliate_url = 'https://www.make.com/en/register?pc=nkloficial',
  updated_at = now()
WHERE slug = 'automacao-ia-negocios-locais';

UPDATE public.partner_programs
SET
  commercial_status = 'affiliate_active',
  affiliate_url = 'https://app.flambra.com/?ref=F19AF05BAC',
  updated_at = now()
WHERE slug = 'flambra';
