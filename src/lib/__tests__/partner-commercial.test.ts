import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_PLACEMENT_SUBIDS,
  buildPartnerOutboundUrl,
  buildProgramGoUrl,
  formatCommissionLabel,
  formatPlacementSubidsText,
  normalizeCommercialStatus,
  parsePlacementSubids,
} from '@/lib/partner-commercial';
import { comparePartnerProgramRelevance } from '@/lib/partner-program-sorting';

test('builds path-based blogging-v2 SubID URLs for Voissy without appending ?subid=', () => {
  const templateUrl = 'https://voissy.com/blogging-v2/6B2160B2C8ACA/{subid}/pt_BR';
  const placementSubids = {
    renda_extra_pesquisas: 'nkl_pesquisas',
    trilha_iniciantes: 'nkl_iniciantes',
    renda_extra_ficha: 'nkl_ficha',
    renda_extra_catalogo: 'nkl_catalogo',
  };

  const pesquisas = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids,
    placement: 'renda_extra_pesquisas',
  });
  const iniciantes = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids,
    placement: 'trilha_iniciantes',
  });
  const ficha = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids,
    placement: 'renda_extra_ficha',
  });
  const catalogo = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids,
    placement: 'renda_extra_catalogo',
  });
  const secondaryHub = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids,
    placement: 'renda_extra_hub',
  });

  assert.equal(pesquisas.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_pesquisas/pt_BR');
  assert.equal(pesquisas.subid, 'nkl_pesquisas');
  assert.equal(iniciantes.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_iniciantes/pt_BR');
  assert.equal(iniciantes.subid, 'nkl_iniciantes');
  assert.equal(ficha.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_ficha/pt_BR');
  assert.equal(ficha.subid, 'nkl_ficha');
  assert.equal(catalogo.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_catalogo/pt_BR');
  assert.equal(catalogo.subid, 'nkl_catalogo');
  assert.equal(secondaryHub.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_catalogo/pt_BR');
  assert.equal(secondaryHub.subid, 'nkl_catalogo');
  assert.equal(secondaryHub.url.includes('{subid}'), false);
});

test('builds distinct query-param SubID URLs when URL has no path placeholder', () => {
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

test('includes default SubIDs for shareable and paid PDFs and builds clean /go URLs', () => {
  assert.equal(DEFAULT_PLACEMENT_SUBIDS.whatsapp_pdf, 'nkl_pdf_whatsapp');
  assert.equal(DEFAULT_PLACEMENT_SUBIDS.paid_pdf, 'nkl_pdf_pago');
  assert.equal(
    buildProgramGoUrl('voissy', 'whatsapp_pdf'),
    'https://nkloficial.com.br/api/programs/go/voissy?placement=whatsapp_pdf',
  );
  assert.equal(
    buildProgramGoUrl('voissy', 'paid_pdf'),
    'https://nkloficial.com.br/api/programs/go/voissy?placement=paid_pdf',
  );

  const templateUrl = 'https://voissy.com/blogging-v2/6B2160B2C8ACA/{subid}/pt_BR';
  const whatsappPdf = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids: DEFAULT_PLACEMENT_SUBIDS,
    placement: 'whatsapp_pdf',
  });
  const paidPdf = buildPartnerOutboundUrl({
    baseUrl: templateUrl,
    placementSubids: DEFAULT_PLACEMENT_SUBIDS,
    placement: 'paid_pdf',
  });

  assert.equal(whatsappPdf.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_pdf_whatsapp/pt_BR');
  assert.equal(whatsappPdf.subid, 'nkl_pdf_whatsapp');
  assert.equal(paidPdf.url, 'https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_pdf_pago/pt_BR');
  assert.equal(paidPdf.subid, 'nkl_pdf_pago');
});
