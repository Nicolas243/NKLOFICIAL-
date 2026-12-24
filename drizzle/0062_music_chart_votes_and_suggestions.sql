CREATE TABLE IF NOT EXISTS public.music_chart_position_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  tab varchar(64) NOT NULL,
  instrument varchar(40) NOT NULL,
  item_id varchar(160) NOT NULL,
  x numeric(5, 2) NOT NULL,
  y numeric(5, 2) NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL,
  CONSTRAINT music_chart_votes_user_item_unique UNIQUE (user_id, tab, instrument, item_id)
);

CREATE INDEX IF NOT EXISTS music_chart_votes_tab_instrument_item_idx
  ON public.music_chart_position_votes (tab, instrument, item_id);

ALTER TABLE public.music_chart_position_votes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS music_chart_votes_select_own ON public.music_chart_position_votes;
CREATE POLICY music_chart_votes_select_own
  ON public.music_chart_position_votes
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS music_chart_votes_insert_own ON public.music_chart_position_votes;
CREATE POLICY music_chart_votes_insert_own
  ON public.music_chart_position_votes
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS music_chart_votes_update_own ON public.music_chart_position_votes;
CREATE POLICY music_chart_votes_update_own
  ON public.music_chart_position_votes
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.music_item_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.user_profiles(id) ON DELETE SET NULL,
  tab varchar(64) NOT NULL,
  instrument varchar(40) NOT NULL,
  item_name varchar(180) NOT NULL,
  brand varchar(120),
  estimated_price varchar(80),
  reference_url text,
  notes text,
  status varchar(24) DEFAULT 'pending' NOT NULL,
  admin_notes text,
  created_at timestamp DEFAULT now() NOT NULL,
  reviewed_at timestamp
);

ALTER TABLE public.music_item_suggestions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS music_item_suggestions_insert_authenticated ON public.music_item_suggestions;
CREATE POLICY music_item_suggestions_insert_authenticated
  ON public.music_item_suggestions
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
