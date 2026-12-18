import type { CommercialStatus } from './partner-commercial';

export type PartnerProgramRelevanceInput = {
  name: string;
  tags: readonly string[];
  finalRating: number;
  commercialStatus?: CommercialStatus | string | null;
  commercialBadge?: string | null;
};

const BEGINNER_EDITORIAL_TAG = 'Melhor para Começar';

export function hasBeginnerEditorialTag(tags: readonly string[]): boolean {
  return tags.includes(BEGINNER_EDITORIAL_TAG);
}

export function getCommercialSpotlightTier(input: PartnerProgramRelevanceInput): number {
  if (input.commercialStatus === 'sponsored_paid') {
    return 2;
  }
  if (input.commercialStatus === 'affiliate_pilot' || Boolean(input.commercialBadge?.trim())) {
    return 1;
  }
  return 0;
}

export function comparePartnerProgramRelevance(
  left: PartnerProgramRelevanceInput,
  right: PartnerProgramRelevanceInput,
): number {
  const tierDifference = getCommercialSpotlightTier(right) - getCommercialSpotlightTier(left);
  if (tierDifference !== 0) {
    return tierDifference;
  }

  const leftIsBeginner = hasBeginnerEditorialTag(left.tags);
  const rightIsBeginner = hasBeginnerEditorialTag(right.tags);

  if (leftIsBeginner !== rightIsBeginner) {
    return leftIsBeginner ? -1 : 1;
  }

  const ratingDifference = right.finalRating - left.finalRating;
  return ratingDifference !== 0
    ? ratingDifference
    : left.name.localeCompare(right.name, 'pt-BR');
}
