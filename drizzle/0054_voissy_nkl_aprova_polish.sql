-- Migration 0054: Voissy NKL Aprova badge, monthly earning estimate, and normal points tag

UPDATE public.partner_programs
SET
  commercial_badge = 'NKL Aprova',
  earning_potential = 'R$ 50 a R$ 200/mês',
  exclusive_benefit = NULL,
  tags = '["+1.200 pontos bônus","Pesquisas remuneradas","Celular","Sem investimento","Iniciantes","Português"]'::jsonb,
  updated_at = now()
WHERE slug = 'voissy';
