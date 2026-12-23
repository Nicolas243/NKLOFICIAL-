export const BEGINNER_EDITORIAL_TAG = 'Melhor para Começar';
export const BEGINNER_EDITORIAL_RATING = 9;

const BEGINNER_EDITORIAL_SLUGS = new Set([
  'pawns-app',
  'fluencify',
  'apphub',
  'aligner',
  'canal-dark-youtube-notebooklm',
  'quintoandar-indica-ai',
  'utest',
  'babel-audio',
  'honeygain',
  'mercado-pago',
  'goodwall',
  'clipping-videos-remunerado',
  'guia-ferramentas-ia',
  'prolific',
  'mercor',
  'voissy',
]);

const WITHDRAWAL_TAGS: Record<string, string> = {
  fluencify: '1º saque em 15 dias',
};

export function isBeginnerProgramEffective(
  slug: string,
  isBeginnerOverride?: boolean | null,
): boolean {
  if (isBeginnerOverride === true) return true;
  if (isBeginnerOverride === false) return false;
  return BEGINNER_EDITORIAL_SLUGS.has(slug);
}

export function editorialProgramTags(
  slug: string,
  tags: string[],
  isBeginnerOverride?: boolean | null,
): string[] {
  const withUgc = slug === 'sideshift' && !tags.includes('UGC')
    ? [...tags, 'UGC']
    : tags;
  const isBeginner = isBeginnerProgramEffective(slug, isBeginnerOverride);
  const withBeginnerTag = isBeginner
    ? (withUgc.includes(BEGINNER_EDITORIAL_TAG) ? withUgc : [BEGINNER_EDITORIAL_TAG, ...withUgc])
    : withUgc.filter((tag) => tag !== BEGINNER_EDITORIAL_TAG);
  const withdrawalTag = WITHDRAWAL_TAGS[slug];
  return withdrawalTag && !withBeginnerTag.includes(withdrawalTag)
    ? [...withBeginnerTag, withdrawalTag]
    : withBeginnerTag;
}

export function editorialProgramRating(
  slug: string,
  rating: number,
  isBeginnerOverride?: boolean | null,
): number {
  return isBeginnerProgramEffective(slug, isBeginnerOverride)
    ? BEGINNER_EDITORIAL_RATING
    : Math.min(9, Math.max(6, rating));
}

export function getReviewedWithdrawalTag(slug: string): string | null {
  return WITHDRAWAL_TAGS[slug] ?? null;
}
