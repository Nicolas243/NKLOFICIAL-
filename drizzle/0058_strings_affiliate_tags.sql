-- Migration: 0058_strings_affiliate_tags.sql
-- Purpose: Safely append affiliate tracking parameters to search URLs in public.strings_catalog.affiliate_links
-- without overwriting existing shortlinks (amzn.to, ebay.us, meli.la, s.shopee.com.br) or already-tagged URLs.

BEGIN;

-- 1) Amazon: append tag=nicolassan02d-20&linkCode=ll2 only to Amazon search URLs without tag=
UPDATE public.strings_catalog
SET
  affiliate_links = jsonb_set(
    affiliate_links,
    '{amazon}',
    to_jsonb(
      (affiliate_links->>'amazon') || '&tag=nicolassan02d-20&linkCode=ll2'
    ),
    false
  ),
  updated_at = NOW()
WHERE
  affiliate_links IS NOT NULL
  AND jsonb_typeof(affiliate_links) = 'object'
  AND affiliate_links ? 'amazon'
  AND COALESCE(affiliate_links->>'amazon', '') ~* '^https?://(www\.)?amazon\.com\.br/s\?'
  AND COALESCE(affiliate_links->>'amazon', '') !~* 'amzn\.to'
  AND COALESCE(affiliate_links->>'amazon', '') !~* '[?&]tag=';

-- 2) eBay: append Partner Network params only to eBay search URLs without campid=
UPDATE public.strings_catalog
SET
  affiliate_links = jsonb_set(
    affiliate_links,
    '{ebay}',
    to_jsonb(
      CASE
        WHEN POSITION('?' IN (affiliate_links->>'ebay')) > 0
          THEN (affiliate_links->>'ebay') || '&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339144991&toolid=10001&mkevt=1'
        ELSE (affiliate_links->>'ebay') || '?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339144991&toolid=10001&mkevt=1'
      END
    ),
    false
  ),
  updated_at = NOW()
WHERE
  affiliate_links IS NOT NULL
  AND jsonb_typeof(affiliate_links) = 'object'
  AND affiliate_links ? 'ebay'
  AND COALESCE(affiliate_links->>'ebay', '') ~* '^https?://(www\.)?ebay\.com/sch/'
  AND COALESCE(affiliate_links->>'ebay', '') !~* 'ebay\.us'
  AND COALESCE(affiliate_links->>'ebay', '') !~* '[?&]campid=';

COMMIT;
