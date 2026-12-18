-- Migration 0055: Switch Voissy affiliate URL to official path-based SubID template (blogging-v2)

UPDATE public.partner_programs
SET
  affiliate_url = 'https://voissy.com/blogging-v2/6B2160B2C8ACA/{subid}/pt_BR',
  updated_at = now()
WHERE slug = 'voissy';
