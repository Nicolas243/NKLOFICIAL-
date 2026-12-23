-- Migration: 0059_normalize_strings_core_material.sql
-- Purpose: Normalize all 27 distinct core_material values in public.strings_catalog
-- into strictly 5 canonical Portuguese categories:
--   'Sintético'
--   'Aço'
--   'Aço Trançado'
--   'Tripa Natural'
--   'Híbrido (Aço / Sintético)'
-- Idempotent: only updates rows whose normalized category differs from the stored value.

BEGIN;

WITH normalized AS (
  SELECT
    id,
    CASE
      WHEN core_material IS NULL OR btrim(core_material) = '' THEN 'Sintético'
      -- Explicit mapping + rule parity with normalizeStringCoreCategory() in src/lib/music-sound-charts-data.ts
      WHEN lower(btrim(core_material)) ~ '(aço|aco|steel)'
        AND lower(btrim(core_material)) ~ '(sint|synt|tripa)'
        THEN 'Híbrido (Aço / Sintético)'
      WHEN lower(btrim(core_material)) LIKE '%tripa%'
        AND lower(btrim(core_material)) !~ '(sint|synt)'
        THEN 'Tripa Natural'
      WHEN lower(btrim(core_material)) !~ '(sint|synt)'
        AND (
          lower(btrim(core_material)) ~ '(entran|tranc|tranç|tran|rope|espiral|flexiv|flexív)'
          OR (
            lower(btrim(core_material)) LIKE '%multifilamento%'
            AND lower(btrim(core_material)) ~ '(aço|aco|steel)'
          )
        )
        THEN 'Aço Trançado'
      WHEN lower(btrim(core_material)) ~ '(sint|synt|nylon|náilon|nailon|perlon|zyex|kevlar|stabalon|w-core)'
        THEN 'Sintético'
      WHEN lower(btrim(core_material)) ~ '(aço|aco|steel|cromo|inox|carbono|bronze|metal|tungst|liga)'
        THEN 'Aço'
      ELSE 'Sintético'
    END AS next_core
  FROM public.strings_catalog
)
UPDATE public.strings_catalog AS s
SET
  core_material = n.next_core,
  updated_at = NOW()
FROM normalized AS n
WHERE
  s.id = n.id
  AND s.core_material IS DISTINCT FROM n.next_core;

COMMIT;
