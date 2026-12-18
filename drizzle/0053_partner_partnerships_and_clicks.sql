-- Migration 0053: Parcerias comerciais (status, comissao, SubIDs por placement), rastreamento de cliques LGPD-safe e piloto Voissy Brasil

ALTER TABLE public.partner_programs
  ADD COLUMN IF NOT EXISTS commercial_status varchar(32) NOT NULL DEFAULT 'organic_unpaid',
  ADD COLUMN IF NOT EXISTS commercial_badge text,
  ADD COLUMN IF NOT EXISTS commission_value numeric(10, 2),
  ADD COLUMN IF NOT EXISTS commission_currency varchar(10),
  ADD COLUMN IF NOT EXISTS commission_model varchar(40),
  ADD COLUMN IF NOT EXISTS pilot_starts_at timestamptz,
  ADD COLUMN IF NOT EXISTS pilot_ends_at timestamptz,
  ADD COLUMN IF NOT EXISTS commercial_notes text,
  ADD COLUMN IF NOT EXISTS exclusive_benefit text,
  ADD COLUMN IF NOT EXISTS cta_hint text,
  ADD COLUMN IF NOT EXISTS subid_param_name varchar(40) NOT NULL DEFAULT 'subid',
  ADD COLUMN IF NOT EXISTS placement_subids jsonb NOT NULL DEFAULT '{}'::jsonb;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'partner_programs_commercial_status_check'
  ) THEN
    ALTER TABLE public.partner_programs
      ADD CONSTRAINT partner_programs_commercial_status_check
      CHECK (commercial_status IN ('organic_unpaid', 'affiliate_pilot', 'affiliate_active', 'sponsored_paid'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_partner_programs_commercial_status
  ON public.partner_programs (commercial_status);

UPDATE public.partner_programs
SET commercial_status = 'affiliate_active'
WHERE affiliate_url IS NOT NULL
  AND btrim(affiliate_url) <> ''
  AND commercial_status = 'organic_unpaid';

CREATE TABLE IF NOT EXISTS public.partner_program_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id uuid NOT NULL REFERENCES public.partner_programs(id) ON DELETE CASCADE,
  program_slug varchar(120) NOT NULL,
  placement varchar(80) NOT NULL,
  subid varchar(120),
  target_url text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_partner_program_clicks_program_id
  ON public.partner_program_clicks (program_id);

CREATE INDEX IF NOT EXISTS idx_partner_program_clicks_program_slug
  ON public.partner_program_clicks (program_slug);

CREATE INDEX IF NOT EXISTS idx_partner_program_clicks_created_at_desc
  ON public.partner_program_clicks (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_partner_program_clicks_program_placement
  ON public.partner_program_clicks (program_id, placement);

ALTER TABLE public.partner_program_clicks ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'partner_program_clicks'
      AND policyname = 'deny_direct_client_access'
  ) THEN
    CREATE POLICY deny_direct_client_access
      ON public.partner_program_clicks
      AS RESTRICTIVE
      FOR ALL
      TO anon, authenticated
      USING (false)
      WITH CHECK (false);
  END IF;
END $$;

INSERT INTO public.partner_programs (
  slug,
  name,
  short_description,
  long_description,
  category,
  difficulty,
  tags,
  website_url,
  affiliate_url,
  editorial_rating,
  editorial_source,
  pros,
  cons,
  requirements,
  payment_methods,
  earning_potential,
  last_verified_at,
  zero_investment_required,
  status,
  commercial_status,
  commercial_badge,
  commission_value,
  commission_currency,
  commission_model,
  pilot_starts_at,
  pilot_ends_at,
  commercial_notes,
  exclusive_benefit,
  cta_hint,
  subid_param_name,
  placement_subids
)
VALUES (
  'voissy',
  'Voissy',
  'Responda pesquisas remuneradas online em português no Brasil com cadastro gratuito e ganhe +1.200 pontos de boas-vindas pelo link exclusivo do Portal NKL.',
  'A Voissy é uma plataforma de pesquisas de opinião remuneradas disponível no Brasil sem investimento inicial e com rotina flexível pelo celular ou computador. Cadastrando-se pelo link oficial do Portal NKL e confirmando seu e-mail (DOI), você já começa com +1.200 pontos de boas-vindas, além dos pontos acumulados ao completar seus questionários de perfil e novas pesquisas compatíveis.',
  'Pesquisas remuneradas',
  'fácil',
  '["Pesquisas remuneradas", "Celular", "Sem investimento", "Iniciantes", "Português", "Bônus de cadastro"]'::jsonb,
  'https://voissy.com/pt_BR',
  'https://voissy.com/blogging/6B2160B2C8ACA/pt_BR',
  9,
  'Curadoria Portal NKL · Piloto oficial de 30 dias (Brasil)',
  '["+1.200 pontos de boas-vindas pelo link exclusivo do Portal NKL", "100% em português, disponível no Brasil e sem investimento inicial", "Funciona no celular ou computador em horários flexíveis", "Pontos extras ao preencher os questionários de perfil"]'::jsonb,
  '["Disponibilidade de pesquisas varia conforme seu perfil demográfico", "É obrigatório confirmar o e-mail após o cadastro para validar a conta e liberar o bônus"]'::jsonb,
  '["Residir no Brasil", "E-mail válido com confirmação obrigatória (DOI)", "Celular ou computador com internet"]'::jsonb,
  '["PayPal", "Vale-presente"]'::jsonb,
  '+1.200 pts bônus + pesquisas',
  now(),
  true,
  'published',
  'affiliate_pilot',
  'Avaliada / Em teste NKL',
  0.60,
  'EUR',
  'CPL DOI (Brasil)',
  now(),
  now() + interval '30 days',
  'Piloto de 30 dias acordado com Voissy: € 0,60 por cadastro válido no Brasil com e-mail confirmado (DOI), sem taxa fixa. Usar SubID distinto por página/canal.',
  '+1.200 pontos de boas-vindas no cadastro pelo Portal NKL + pontos extras nos questionários de perfil',
  'Importante: confirme seu e-mail logo após o cadastro para ativar a conta e liberar os +1.200 pontos de boas-vindas.',
  'subid',
  '{"renda_extra_pesquisas":"nkl_pesquisas","trilha_iniciantes":"nkl_iniciantes","renda_extra_catalogo":"nkl_catalogo","renda_extra_ficha":"nkl_ficha","whatsapp_pdf":"nkl_pdf","threads":"nkl_threads"}'::jsonb
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  short_description = EXCLUDED.short_description,
  long_description = EXCLUDED.long_description,
  category = EXCLUDED.category,
  difficulty = EXCLUDED.difficulty,
  tags = EXCLUDED.tags,
  website_url = EXCLUDED.website_url,
  affiliate_url = EXCLUDED.affiliate_url,
  editorial_rating = EXCLUDED.editorial_rating,
  editorial_source = EXCLUDED.editorial_source,
  pros = EXCLUDED.pros,
  cons = EXCLUDED.cons,
  requirements = EXCLUDED.requirements,
  payment_methods = EXCLUDED.payment_methods,
  earning_potential = EXCLUDED.earning_potential,
  last_verified_at = EXCLUDED.last_verified_at,
  zero_investment_required = EXCLUDED.zero_investment_required,
  status = EXCLUDED.status,
  commercial_status = EXCLUDED.commercial_status,
  commercial_badge = EXCLUDED.commercial_badge,
  commission_value = EXCLUDED.commission_value,
  commission_currency = EXCLUDED.commission_currency,
  commission_model = EXCLUDED.commission_model,
  pilot_starts_at = EXCLUDED.pilot_starts_at,
  pilot_ends_at = EXCLUDED.pilot_ends_at,
  commercial_notes = EXCLUDED.commercial_notes,
  exclusive_benefit = EXCLUDED.exclusive_benefit,
  cta_hint = EXCLUDED.cta_hint,
  subid_param_name = EXCLUDED.subid_param_name,
  placement_subids = EXCLUDED.placement_subids,
  updated_at = now();
