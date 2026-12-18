import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPartnerOutboundUrl,
  formatCommissionLabel,
  formatPlacementSubidsText,
  normalizeCommercialStatus,
  parsePlacementSubids,
} from '@/lib/partner-commercial';
import { comparePartnerProgramRelevance } from '@/lib/partner-program-sorting';

test('builds distinct SubID URLs per placement for Voissy without mutating clean base URL', () => {
  const baseUrl = 'https://voissy.com/blogging/6B2160B2C8ACA/pt_BR';
  const placementSubids = {
    renda_extra_pesquisas: 'nkl_pesquisas',
    trilha_iniciantes: 'nkl_iniciantes',
  };

  const pesquisas = buildPartnerOutboundUrl({
    baseUrl,
    subidParamName: 'subid',
    placementSubids,
    placement: 'renda_extra_pesquisas',
  });
  const iniciantes = buildPartnerOutboundUrl({
    baseUrl,
    subidParamName: 'subid',
    placementSubids,
    placement: 'trilha_iniciantes',
  });
  const unmapped = buildPartnerOutboundUrl({
    baseUrl,
    subidParamName: 'subid',
    placementSubids,
    placement: 'other_place',
  });

  assert.equal(pesquisas.url, 'https://voissy.com/blogging/6B2160B2C8ACA/pt_BR?subid=nkl_pesquisas');
  assert.equal(pesquisas.subid, 'nkl_pesquisas');
  assert.equal(iniciantes.url, 'https://voissy.com/blogging/6B2160B2C8ACA/pt_BR?subid=nkl_iniciantes');
  assert.equal(iniciantes.subid, 'nkl_iniciantes');
  assert.equal(unmapped.url, baseUrl);
  assert.equal(unmapped.subid, null);
});

test('preserves existing query params and safely handles malformed URLs', () => {
  const withQuery = buildPartnerOutboundUrl({
    baseUrl: 'https://example.com/signup?ref=nkl',
    subidParamName: 'aff_sub',
    placementSubids: { threads: 'nkl_threads_01' },
    placement: 'threads',
  });
  assert.equal(withQuery.url, 'https://example.com/signup?ref=nkl&aff_sub=nkl_threads_01');
  assert.equal(withQuery.subid, 'nkl_threads_01');

  const malformed = buildPartnerOutboundUrl({
    baseUrl: 'not-a-valid-url',
    placementSubids: { threads: 'nkl_threads_01' },
    placement: 'threads',
  });
  assert.equal(malformed.url, 'not-a-valid-url');
});

test('parses and formats placement SubIDs from Admin textarea and JSON', () => {
  const parsedFromText = parsePlacementSubids(
    'renda_extra_pesquisas=nkl_pesquisas\ntrilha_iniciantes = nkl_iniciantes!\ninvalid line',
  );
  assert.deepEqual(parsedFromText, {
    renda_extra_pesquisas: 'nkl_pesquisas',
    trilha_iniciantes: 'nkl_iniciantes',
  });
  assert.equal(
    formatPlacementSubidsText(parsedFromText),
    'renda_extra_pesquisas=nkl_pesquisas\ntrilha_iniciantes=nkl_iniciantes',
  );

  assert.equal(normalizeCommercialStatus('affiliate_pilot'), 'affiliate_pilot');
  assert.equal(normalizeCommercialStatus('unknown'), 'organic_unpaid');
  assert.equal(
    formatCommissionLabel({
      commissionValue: '0.60',
      commissionCurrency: 'EUR',
      commissionModel: 'CPL DOI (Brasil)',
    }),
    '€ 0,60 · CPL DOI (Brasil)',
  );
});

test('ranks NKL Aprova and paid partners strictly above higher-rated organic entries', () => {
  const ordered = [
    { name: 'High Rated', tags: ['Melhor para Começar'], finalRating: 9.8, commercialStatus: 'organic_unpaid' },
    { name: 'Voissy', tags: ['Melhor para Começar', '+1.200 pontos bônus'], finalRating: 8.0, commercialStatus: 'affiliate_pilot', commercialBadge: 'NKL Aprova' },
    { name: 'Sponsor', tags: [], finalRating: 7.5, commercialStatus: 'sponsored_paid' },
  ].sort(comparePartnerProgramRelevance);

  assert.deepEqual(
    ordered.map((item) => item.name),
    ['Sponsor', 'Voissy', 'High Rated'],
  );
});
