import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getMusicInstrumentMeta,
  isInstrumentAwareRoute,
  matchesMusicInstrumentText,
  normalizeMusicInstrument,
  withMusicInstrumentHref,
} from '../music-instrument-context';

test('normalizeMusicInstrument handles canonical slugs, aliases and accents', () => {
  assert.equal(normalizeMusicInstrument('violino'), 'violino');
  assert.equal(normalizeMusicInstrument('Viola'), 'viola');
  assert.equal(normalizeMusicInstrument('cello'), 'violoncelo');
  assert.equal(normalizeMusicInstrument('violoncelo'), 'violoncelo');
  assert.equal(normalizeMusicInstrument('baixo'), 'contrabaixo');
  assert.equal(normalizeMusicInstrument('contrabaixo'), 'contrabaixo');
  assert.equal(normalizeMusicInstrument('Violino Elétrico'), 'violino-eletrico');
  assert.equal(normalizeMusicInstrument('eletrico'), 'violino-eletrico');
  assert.equal(normalizeMusicInstrument('todos'), null);
  assert.equal(normalizeMusicInstrument('flauta'), null);
  assert.equal(normalizeMusicInstrument(null), null);
});

test('withMusicInstrumentHref preserves existing query params and maps /recomendados', () => {
  assert.equal(
    withMusicInstrumentHref('/guia-de-cordas?tab=breus', 'viola'),
    '/guia-de-cordas?tab=breus&instrument=viola',
  );
  assert.equal(
    withMusicInstrumentHref('/guia-de-cordas?tab=cordas&instrument=violino', 'violoncelo'),
    '/guia-de-cordas?tab=cordas&instrument=violoncelo',
  );
  assert.equal(
    withMusicInstrumentHref('/professores', 'contrabaixo'),
    '/professores?instrument=contrabaixo',
  );
  assert.equal(
    withMusicInstrumentHref('/luthiers?city=sp#topo', 'viola'),
    '/luthiers?city=sp&instrument=viola#topo',
  );
  assert.equal(
    withMusicInstrumentHref('/recomendados', 'violoncelo'),
    '/recomendados?categoria=cello',
  );
  assert.equal(
    withMusicInstrumentHref('/recomendados?categoria=violino', 'contrabaixo'),
    '/recomendados',
  );
  assert.equal(
    withMusicInstrumentHref('/recomendados', 'violino-eletrico'),
    '/recomendados?categoria=violino',
  );
  assert.equal(withMusicInstrumentHref('/contatos', 'viola'), '/contatos');
  assert.equal(isInstrumentAwareRoute('/guia-de-cordas'), true);
  assert.equal(isInstrumentAwareRoute('/recomendados'), true);
  assert.equal(isInstrumentAwareRoute('/contatos'), false);
});

test('matchesMusicInstrumentText avoids false positives and honors generic specialties', () => {
  assert.equal(matchesMusicInstrumentText('Violino', 'viola'), false);
  assert.equal(matchesMusicInstrumentText('Violoncelo', 'viola'), false);
  assert.equal(matchesMusicInstrumentText('Violoncelo', 'violino'), false);
  assert.equal(matchesMusicInstrumentText('Viola de arco', 'viola'), true);
  assert.equal(matchesMusicInstrumentText('Aulas de Violino e Viola', 'viola'), true);
  assert.equal(matchesMusicInstrumentText('Violino elétrico 5 cordas', 'violino-eletrico'), true);
  assert.equal(matchesMusicInstrumentText('Violino clássico', 'violino-eletrico'), true);
  assert.equal(matchesMusicInstrumentText('Cello', 'violoncelo'), true);
  assert.equal(matchesMusicInstrumentText('Contrabaixo acústico', 'contrabaixo'), true);
  assert.equal(matchesMusicInstrumentText('Cordas friccionadas', 'viola'), true);
  assert.equal(matchesMusicInstrumentText('Instrumentos de arco', 'contrabaixo'), true);
  assert.equal(matchesMusicInstrumentText('', 'violino'), false);
  assert.equal(getMusicInstrumentMeta('violoncelo').soundChartKey, 'cello');
});
