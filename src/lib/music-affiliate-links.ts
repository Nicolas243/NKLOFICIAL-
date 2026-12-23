import { findPdfAffiliateLinks } from './music-pdf-affiliate-map';

export const AMAZON_BR_TAG = 'nicolassan02d-20';
export const EBAY_CAMPAIGN_ID = '5339144991';
export const SHOPEE_AFFILIATE_ID = '18393580594';

export type StoreKey = 'amazon' | 'mercado_livre' | 'shopee' | 'ebay';

export type MusicStoreLink = {
  store: StoreKey;
  label: string;
  url: string;
  isDirectAffiliate: boolean;
};

// Verified direct affiliate shortlinks generated via Mercado Livre (cordasthomastik)
// and Shopee (an_18393580594) official link builders.
const GENERATED_AFFILIATE_SHORTLINKS: Record<string, { mercado_livre?: string; shopee?: string }> = {
  'arco-alemao-contrabaixo-acustico': { mercado_livre: 'https://meli.la/1QRBRBn', shopee: 'https://s.shopee.com.br/1BOtosoosC' },
  'arco-ary-france-pernambuco': { mercado_livre: 'https://meli.la/2RBezmB', shopee: 'https://s.shopee.com.br/5Av2a9OLN9' },
  'arco-codabow-diamond-nx': { mercado_livre: 'https://meli.la/2pUxZPq', shopee: 'https://s.shopee.com.br/7VIxMKZxKM' },
  'arco-contrabaixo-alemao-pernambuco': { mercado_livre: 'https://meli.la/28pBkPe', shopee: 'https://s.shopee.com.br/5VXsymDWli' },
  'arco-contrabaixo-frances-fibra-carbono': { mercado_livre: 'https://meli.la/1t1uKYV', shopee: 'https://s.shopee.com.br/5frJB5CtQj' },
  'arco-dorfler-pernambuco': { mercado_livre: 'https://meli.la/17LqGfY', shopee: 'https://s.shopee.com.br/50bcNqOyi6' },
  'arco-fiddlerman-fibra-de-carbono': { mercado_livre: 'https://meli.la/2iWqTfe', shopee: 'https://s.shopee.com.br/7KzXA1aafL' },
  'arco-frances-pernambuco-contrabaixo': { mercado_livre: 'https://meli.la/1MicN5x', shopee: 'https://s.shopee.com.br/1LiK1BoBXD' },
  'arco-jonpaul-fibra-de-carbono': { mercado_livre: 'https://meli.la/1hHiSHS', shopee: 'https://s.shopee.com.br/4qICBXPc33' },
  'arco-violino-arcos-brasil-pernambuco': { mercado_livre: 'https://meli.la/2XxoBeb', shopee: 'https://s.shopee.com.br/7fcNYdZJzN' },
  'arco-violino-fibra-de-carbono': { mercado_livre: 'https://meli.la/2kt8B3V', shopee: 'https://s.shopee.com.br/W9D1g45Je' },
  'arco-violino-fibra-de-carbono-estudante': { mercado_livre: 'https://meli.la/2GHzE8v', shopee: 'https://s.shopee.com.br/5LESmSNi2D' },
  'arco-violino-fibra-de-carbono-profissional': { mercado_livre: 'https://meli.la/2WEgATR', shopee: 'https://s.shopee.com.br/LpmpN4ied' },
  'arco-violino-pau-brasil': { mercado_livre: 'https://meli.la/2DWF9Y2', shopee: 'https://s.shopee.com.br/2BHR0jxjw0' },
  'arco-violino-pernambuco-master-arcos-brasil': { mercado_livre: 'https://meli.la/222fYcn', shopee: 'https://s.shopee.com.br/7Ag6xibE0K' },
  'arco-violino-pernambuco-profissional': { mercado_livre: 'https://meli.la/2f7Lpyd', shopee: 'https://s.shopee.com.br/1LiK1Dw6ja' },
  'arco-violoncelo-pernambuco-profissional': { mercado_livre: 'https://meli.la/1f96QrU', shopee: 'https://s.shopee.com.br/5qAjNOCG5k' },
  'bag-acolchoado-contrabaixo-acustico-3-4': { mercado_livre: 'https://meli.la/11MwqRs', shopee: 'https://s.shopee.com.br/9ARBLZP6D4' },
  'bag-capa-acolchoada-contrabaixo-acustico': { mercado_livre: 'https://meli.la/1pvRfPb', shopee: 'https://s.shopee.com.br/AUwYvzksxV' },
  'breu-carlsson-contrabaixo': { mercado_livre: 'https://meli.la/1xratbz', shopee: 'https://s.shopee.com.br/4B2VNfvVX9' },
  'breu-daddario-kaplan-artcraft': { mercado_livre: 'https://meli.la/2Mt5JRq', shopee: 'https://s.shopee.com.br/3VmoaRy2sx' },
  'breu-gustave-bernardel': { mercado_livre: 'https://meli.la/1bBmT9D', shopee: 'https://s.shopee.com.br/1gLAP1SINR' },
  'breu-hill-dark': { mercado_livre: 'https://meli.la/2NFyaeE', shopee: 'https://s.shopee.com.br/5Av2ZVEEyf' },
  'breu-hill-light': { mercado_livre: 'https://meli.la/2oeNqvW', shopee: 'https://s.shopee.com.br/50bcNCEsJc' },
  'breu-kolstein-all-weather-contrabaixo': { mercado_livre: 'https://meli.la/1oSiFRo', shopee: 'https://s.shopee.com.br/40j5BMw8s6' },
  'breu-kolstein-pops-contrabaixo': { mercado_livre: 'https://meli.la/1SKbu4o', shopee: 'https://s.shopee.com.br/115TcZpSDB' },
  'breu-kolstein-ultra-contrabaixo': { mercado_livre: 'https://meli.la/2JpAiA6', shopee: 'https://s.shopee.com.br/2qX7nDN7iB' },
  'breu-liebenzeller-gold-i': { mercado_livre: 'https://meli.la/19FR3G1', shopee: 'https://s.shopee.com.br/A00IKMVqWW' },
  'breu-mauro-calixto': { mercado_livre: 'https://meli.la/2sBZfGr', shopee: 'https://s.shopee.com.br/4LLvZyusC8' },
  'breu-melos-cello': { mercado_livre: 'https://meli.la/2Lt6nik', shopee: 'https://s.shopee.com.br/2gDhauNl38' },
  'breu-melos-dark-violin': { mercado_livre: 'https://meli.la/1g4PCTT', shopee: 'https://s.shopee.com.br/AKd8iyUZqc' },
  'breu-melos-light-violin': { mercado_livre: 'https://meli.la/2rzMTXw', shopee: 'https://s.shopee.com.br/AAJiWfVDBZ' },
  'breu-melos-viola': { mercado_livre: 'https://meli.la/1CyXS7F', shopee: 'https://s.shopee.com.br/3B9yBpLr2D' },
  'breu-nyman-harto-contrabaixo': { mercado_livre: 'https://meli.la/2oTWwTi', shopee: 'https://s.shopee.com.br/8fUujxQQgx' },
  'breu-pirastro-cellisto': { mercado_livre: 'https://meli.la/2sE1nwV', shopee: 'https://s.shopee.com.br/1qeabKRf2S' },
  'breu-pirastro-eudoxa': { mercado_livre: 'https://meli.la/1N1VmMB', shopee: 'https://s.shopee.com.br/2LarCFPl1V' },
  'breu-pirastro-goldflex': { mercado_livre: 'https://meli.la/2uuH3Ei', shopee: 'https://s.shopee.com.br/20y0nWpqxE' },
  'breu-pirastro-obligato-violino': { mercado_livre: 'https://meli.la/23TrAnP', shopee: 'https://s.shopee.com.br/2BHQzwQOMU' },
  'breu-pirastro-oliv-evah': { mercado_livre: 'https://meli.la/1tsXjRx', shopee: 'https://s.shopee.com.br/gSdDAbFYx' },
  'breu-pirastro-schwarz': { mercado_livre: 'https://meli.la/2Bco8Zn', shopee: 'https://s.shopee.com.br/qm3PTacDy' },
  'breu-pirastro-tonica': { mercado_livre: 'https://meli.la/2usdjxB', shopee: 'https://s.shopee.com.br/20y0ndR1hT' },
  'breu-pops-contrabaixo': { mercado_livre: 'https://meli.la/2YrE36j', shopee: 'https://s.shopee.com.br/4VfLmHuErB' },
  'breu-thomastik-dominant': { mercado_livre: 'https://meli.la/2soaQmi', shopee: 'https://s.shopee.com.br/8Ks4LIcBuA' },
  'breu-thomastik-peter-infeld': { mercado_livre: 'https://meli.la/1u7fvNW', shopee: 'https://s.shopee.com.br/8VBUXbbYZD' },
  'breu-thomastik-two-step-booster': { mercado_livre: 'https://meli.la/2WLGudN', shopee: 'https://s.shopee.com.br/115Tdfalw9' },
  'capa-bag-simples-contrabaixo-acustico-3-4': { mercado_livre: 'https://meli.la/1QkLEGY', shopee: 'https://s.shopee.com.br/A00IObzvmH' },
  'capa-bag-simples-nylon-violino-4-4': { mercado_livre: 'https://meli.la/2NEgsFj', shopee: 'https://s.shopee.com.br/5Av2dg6H6O' },
  'captador-fishman-v200-violino': { mercado_livre: 'https://meli.la/2hp6tVr', shopee: 'https://s.shopee.com.br/1W1kDWvTOd' },
  'captador-kna-vv2-violino': { mercado_livre: 'https://meli.la/2vMUS7q', shopee: 'https://s.shopee.com.br/20y0oRtZNm' },
  'captador-lr-baggs-violin-pickup': { mercado_livre: 'https://meli.la/19WFwiy', shopee: 'https://s.shopee.com.br/2LarD3sIho' },
  'captador-realist-copperhead': { mercado_livre: 'https://meli.la/1ZU8Jmy', shopee: 'https://s.shopee.com.br/2VuHPMrfMr' },
  'captador-realist-fishman-full-circle-contrabaixo': { mercado_livre: 'https://meli.la/2SxvhgB', shopee: 'https://s.shopee.com.br/qm3QGq5YA' },
  'case-rigido-contrabaixo-acustico-rodas': { mercado_livre: 'https://meli.la/1ZqZW3L', shopee: 'https://s.shopee.com.br/907l9GPjY3' },
  'case-rigido-fibra-de-vidro-contrabaixo-acustico': { mercado_livre: 'https://meli.la/19qMyfR', shopee: 'https://s.shopee.com.br/A00IL4mmyQ' },
  'cavalete-aubert-de-luxe-violino': { mercado_livre: 'https://meli.la/1TjTW9T', shopee: 'https://s.shopee.com.br/1qeabpSgK9' },
  'cavalete-aubert-luxe-violino': { mercado_livre: 'https://meli.la/17ERnhK', shopee: 'https://s.shopee.com.br/1gLAPWTJf6' },
  'cavalete-aubert-mirecourt-contrabaixo': { mercado_livre: 'https://meli.la/1ZTRUGd', shopee: 'https://s.shopee.com.br/80FDxCQXA9' },
  'cavalete-aubert-mirecourt-violino': { mercado_livre: 'https://meli.la/279X5hs', shopee: 'https://s.shopee.com.br/7Ag6xCW8jg' },
  'cavalete-aubert-numero-7-violino': { mercado_livre: 'https://meli.la/31wokdf', shopee: 'https://s.shopee.com.br/qm3PzWULv' },
  'cavalete-barsa-bosnia-deluxe-violino': { mercado_livre: 'https://meli.la/2itqzS9', shopee: 'https://s.shopee.com.br/5frJEb4N5R' },
  'cavalete-barsa-bosnia-viola': { mercado_livre: 'https://meli.la/16d2HZZ', shopee: 'https://s.shopee.com.br/5VXt2I50QQ' },
  'cavalete-barsa-bosnia-violino-1-estrela': { mercado_livre: 'https://meli.la/1df1LL4', shopee: 'https://s.shopee.com.br/5qAjQu3jkS' },
  'cavalete-barsa-bosnia-violoncelo': { mercado_livre: 'https://meli.la/1pv2vrT', shopee: 'https://s.shopee.com.br/5LESpz5dlP' },
  'cavalete-bausch-violino': { mercado_livre: 'https://meli.la/1ZgwKzY', shopee: 'https://s.shopee.com.br/3qPezWtzzn' },
  'cavalete-despiau-1-tree': { mercado_livre: 'https://meli.la/2HyS9aM', shopee: 'https://s.shopee.com.br/5frJAt4Xcj' },
  'cavalete-despiau-2-trees': { mercado_livre: 'https://meli.la/1m1qwfA', shopee: 'https://s.shopee.com.br/5VXsya5Axi' },
  'cavalete-despiau-3-trees': { mercado_livre: 'https://meli.la/2gEpfrV', shopee: 'https://s.shopee.com.br/5LESmH5oIh' },
  'cavalete-despiau-contrabaixo': { mercado_livre: 'https://meli.la/33KNki5', shopee: 'https://s.shopee.com.br/AKd8jUHeQZ' },
  'cavalete-despiau-superieur': { mercado_livre: 'https://meli.la/13a4CHd', shopee: 'https://s.shopee.com.br/7pvnkrwIEC' },
  'cavalete-milo-stamm-royal': { mercado_livre: 'https://meli.la/1MVA9s4', shopee: 'https://s.shopee.com.br/3g6EnDudKk' },
  'cavalete-milo-stamm-standard': { mercado_livre: 'https://meli.la/1a1DgN7', shopee: 'https://s.shopee.com.br/3VmoauvGfh' },
  'cavalete-regulavel-contrabaixo-acustico': { mercado_livre: 'https://meli.la/2aYHhzT', shopee: 'https://s.shopee.com.br/gSdDxqit9' },
  'cavalete-teller-1-star-violino': { mercado_livre: 'https://meli.la/1xwkU9P', shopee: 'https://s.shopee.com.br/7fcNYYwvZB' },
  'cavalete-teller-3-star-violino': { mercado_livre: 'https://meli.la/2ZdELmE', shopee: 'https://s.shopee.com.br/1qeabr1c3L' },
  'cavalete-teller-4-star-violino': { mercado_livre: 'https://meli.la/2CU563K', shopee: 'https://s.shopee.com.br/3LTOObvu0e' },
  'cavalete-teller-contrabaixo': { mercado_livre: 'https://meli.la/2wK5WjN', shopee: 'https://s.shopee.com.br/8AYe9VPtpA' },
  'corda-contrabaixo-daddario-helicore-hybrid': { mercado_livre: 'https://meli.la/1NGCc94', shopee: 'https://s.shopee.com.br/20y0nzvjmc' },
  'corda-contrabaixo-daddario-helicore-orchestral': { mercado_livre: 'https://meli.la/18oPJ8k', shopee: 'https://s.shopee.com.br/2VuHOutplh' },
  'corda-contrabaixo-daddario-prelude': { mercado_livre: 'https://meli.la/2rXbPu5', shopee: 'https://s.shopee.com.br/2BHR0Iv6Rf' },
  'corda-contrabaixo-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/2UvGHJi', shopee: 'https://s.shopee.com.br/9ARBL9iTCe' },
  'corda-contrabaixo-pirastro-evah-pirazzi-slap': { mercado_livre: 'https://meli.la/2HNX8fc', shopee: 'https://s.shopee.com.br/907l8qj6Xd' },
  'corda-contrabaixo-pirastro-flexocor-deluxe': { mercado_livre: 'https://meli.la/1rjP1KA', shopee: 'https://s.shopee.com.br/8AYe9JmHEQ' },
  'corda-contrabaixo-pirastro-obligato': { mercado_livre: 'https://meli.la/2b3zpU4', shopee: 'https://s.shopee.com.br/8AYe9KYGGl' },
  'corda-contrabaixo-pirastro-original-flexocor': { mercado_livre: 'https://meli.la/2tu5ogk', shopee: 'https://s.shopee.com.br/2LarCbuT6e' },
  'corda-contrabaixo-pirastro-perpetual': { mercado_livre: 'https://meli.la/34oyzkd', shopee: 'https://s.shopee.com.br/80FDx0muZP' },
  'corda-contrabaixo-thomastik-belcanto': { mercado_livre: 'https://meli.la/28QAKZj', shopee: 'https://s.shopee.com.br/qm3PpRnUu' },
  'corda-contrabaixo-thomastik-dominant': { mercado_livre: 'https://meli.la/1D7Bmbn', shopee: 'https://s.shopee.com.br/gSdDWSQpt' },
  'corda-contrabaixo-thomastik-spirocore-mittel': { mercado_livre: 'https://meli.la/236RLwt', shopee: 'https://s.shopee.com.br/1gLAPMOco3' },
  'corda-contrabaixo-thomastik-spirocore-weich': { mercado_livre: 'https://meli.la/2ABwrCi', shopee: 'https://s.shopee.com.br/1qeabfNzT4' },
  'corda-contrabaixo-thomastik-superflexible': { mercado_livre: 'https://meli.la/1gnP1zS', shopee: 'https://s.shopee.com.br/8Ks4LcldtR' },
  'corda-viola-daddario-helicore': { mercado_livre: 'https://meli.la/1n3eXLL', shopee: 'https://s.shopee.com.br/AAJiWv2gI3' },
  'corda-viola-daddario-kaplan': { mercado_livre: 'https://meli.la/2hTPfc6', shopee: 'https://s.shopee.com.br/20y0nvBMuJ' },
  'corda-viola-daddario-prelude': { mercado_livre: 'https://meli.la/1bQRvJs', shopee: 'https://s.shopee.com.br/1qeabcC0FI' },
  'corda-viola-daddario-zyex': { mercado_livre: 'https://meli.la/1ePXguH', shopee: 'https://s.shopee.com.br/8Ks4LY9f0i' },
  'corda-viola-jargar-classic': { mercado_livre: 'https://meli.la/1VdqBbn', shopee: 'https://s.shopee.com.br/1gLAPJCdaH' },
  'corda-viola-larsen-aurora': { mercado_livre: 'https://meli.la/2cXonvy', shopee: 'https://s.shopee.com.br/9KkbYz531j' },
  'corda-viola-larsen-original': { mercado_livre: 'https://meli.la/1cXZtQD', shopee: 'https://s.shopee.com.br/A00IKc3Jd0' },
  'corda-viola-larsen-virtuoso': { mercado_livre: 'https://meli.la/2cEHSQp', shopee: 'https://s.shopee.com.br/AUwYvX1Pc5' },
  'corda-viola-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/2MDggaa', shopee: 'https://s.shopee.com.br/8VBUXnNlyo' },
  'corda-viola-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/2xp4WR5', shopee: 'https://s.shopee.com.br/8Ks4LUOPJn' },
  'corda-viola-pirastro-obligato': { mercado_livre: 'https://meli.la/2zwrHLR', shopee: 'https://s.shopee.com.br/7VIxLxRa0e' },
  'corda-viola-pirastro-perpetual': { mercado_livre: 'https://meli.la/2JDrNVw', shopee: 'https://s.shopee.com.br/1LiK0eJRvQ' },
  'corda-viola-pirastro-tonica': { mercado_livre: 'https://meli.la/1gZxVjk', shopee: 'https://s.shopee.com.br/7KzX9eSDLd' },
  'corda-viola-pirastro-violino': { mercado_livre: 'https://meli.la/1FGzP6Z', shopee: 'https://s.shopee.com.br/7pvnkZQJKk' },
  'corda-viola-thomastik-dominant': { mercado_livre: 'https://meli.la/1Cfb7Pk', shopee: 'https://s.shopee.com.br/1gLAPGIBFW' },
  'corda-viola-thomastik-dynamo': { mercado_livre: 'https://meli.la/2o11Cb9', shopee: 'https://s.shopee.com.br/1qeabZHXuZ' },
  'corda-viola-thomastik-peter-infeld': { mercado_livre: 'https://meli.la/1JZSWSV', shopee: 'https://s.shopee.com.br/8poKwQqthw' },
  'corda-viola-thomastik-rondo-gold': { mercado_livre: 'https://meli.la/2MJTNqv', shopee: 'https://s.shopee.com.br/1BOtpya8bA' },
  'corda-viola-thomastik-spirocore': { mercado_livre: 'https://meli.la/1YSuHUE', shopee: 'https://s.shopee.com.br/AKd8jE22x2' },
  'corda-viola-thomastik-vision': { mercado_livre: 'https://meli.la/1cYxdFs', shopee: 'https://s.shopee.com.br/1W1kCxIoaT' },
  'corda-violino-6hveb-hill-e-b-med': { mercado_livre: 'https://meli.la/1ZGdRmj', shopee: 'https://s.shopee.com.br/8VBUYdpIjz' },
  'corda-violino-6hvebf-hill-e-b-thick': { mercado_livre: 'https://meli.la/2G7xzXY', shopee: 'https://s.shopee.com.br/8fUukwofP2' },
  'corda-violino-6hvel-hill-e-l-med': { mercado_livre: 'https://meli.la/2QMaB3j', shopee: 'https://s.shopee.com.br/6q3GZalxgs' },
  'corda-violino-6hvelf-hill-e-l-thick': { mercado_livre: 'https://meli.la/2RgodiV', shopee: 'https://s.shopee.com.br/6fjqNHmb1r' },
  'corda-violino-alice-a703': { mercado_livre: 'https://meli.la/1wKqW76', shopee: 'https://s.shopee.com.br/6VQQAynEMq' },
  'corda-violino-alice-a708': { mercado_livre: 'https://meli.la/2L1brWJ', shopee: 'https://s.shopee.com.br/6L6zyfnrhp' },
  'corda-violino-alice-a747': { mercado_livre: 'https://meli.la/2WGJVod', shopee: 'https://s.shopee.com.br/6AnZmMoV2o' },
  'corda-violino-corelli-alliance': { mercado_livre: 'https://meli.la/2ygBpzy', shopee: 'https://s.shopee.com.br/AAJiXd2RBh' },
  'corda-violino-corelli-cantiga': { mercado_livre: 'https://meli.la/2uwv8qd', shopee: 'https://s.shopee.com.br/AKd8jw1nqk' },
  'corda-violino-corelli-crystal': { mercado_livre: 'https://meli.la/1SVkSQE', shopee: 'https://s.shopee.com.br/AUwYwF1AVn' },
  'corda-violino-corelli-solea': { mercado_livre: 'https://meli.la/33ougch', shopee: 'https://s.shopee.com.br/9KkbY65bsa' },
  'corda-violino-d-addario-ascente': { mercado_livre: 'https://meli.la/1huevP1', shopee: 'https://s.shopee.com.br/30qY0YwACX' },
  'corda-violino-d-addario-helicore': { mercado_livre: 'https://meli.la/2uYHoC4', shopee: 'https://s.shopee.com.br/9V41kP4yXd' },
  'corda-violino-d-addario-kaplan-amo': { mercado_livre: 'https://meli.la/1UtS222', shopee: 'https://s.shopee.com.br/60U9ZzDZ4t' },
  'corda-violino-d-addario-kaplan-vivo': { mercado_livre: 'https://meli.la/2SRtriM', shopee: 'https://s.shopee.com.br/5qAjNgECPs' },
  'corda-violino-d-addario-ns-electric': { mercado_livre: 'https://meli.la/1yh7t6f', shopee: 'https://s.shopee.com.br/2qX7oFwnXW' },
  'corda-violino-d-addario-prelude': { mercado_livre: 'https://meli.la/2wmVHFb', shopee: 'https://s.shopee.com.br/5frJBNEpkr' },
  'corda-violino-d-addario-pro-arte': { mercado_livre: 'https://meli.la/1V7N4rN', shopee: 'https://s.shopee.com.br/2gDhbwxQsV' },
  'corda-violino-daddario-helicore': { mercado_livre: 'https://meli.la/1rkNVRP', shopee: 'https://s.shopee.com.br/9pgs8VL6Li' },
  'corda-violino-daddario-prelude': { mercado_livre: 'https://meli.la/1Z7FY4T', shopee: 'https://s.shopee.com.br/9fNRwCLjgh' },
  'corda-violino-di-pietro-studio-uno': { mercado_livre: 'https://meli.la/1ZDYZ7t', shopee: 'https://s.shopee.com.br/3qPf05szVk' },
  'corda-violino-dogal-b48-marchio-blu-blue-tag-special-alloy-violin': { mercado_livre: 'https://meli.la/1cJEMRY', shopee: 'https://s.shopee.com.br/3g6Enmtcqj' },
  'corda-violino-dogal-b488-marchio-blu-blue-tag-special-alloy-violin': { mercado_livre: 'https://meli.la/1drY3n8', shopee: 'https://s.shopee.com.br/2qX7oK3ugV' },
  'corda-violino-dogal-capriccio': { mercado_livre: 'https://meli.la/2JVhg1A', shopee: 'https://s.shopee.com.br/3g6Enr0jzg' },
  'corda-violino-dogal-e170-electrosound-chrome-electric-violin-strings': { mercado_livre: 'https://meli.la/1vnQ1hX', shopee: 'https://s.shopee.com.br/3qPf0A06ej' },
  'corda-violino-dogal-e1705s-electrosound-5-string-electric-violin-strings': { mercado_livre: 'https://meli.la/2GL4ApQ', shopee: 'https://s.shopee.com.br/3LTOPF20fe' },
  'corda-violino-dogal-e1705smw-electrosound-5-string-electric-violin-strings': { mercado_livre: 'https://meli.la/1xft3Kd', shopee: 'https://s.shopee.com.br/3VmobY1NKh' },
  'corda-violino-dogal-green-label': { mercado_livre: 'https://meli.la/1vpUBRq', shopee: 'https://s.shopee.com.br/AUwYwQnB8J' },
  'corda-violino-dogal-r31-marchio-rosso-red-tag-chrome-violin-strings': { mercado_livre: 'https://meli.la/2V1XZMQ', shopee: 'https://s.shopee.com.br/80FDxpwhCq' },
  'corda-violino-dogal-t156oc-orchestra-chromesteel-violin-strings-synthetic-gut': { mercado_livre: 'https://meli.la/2YmEaqo', shopee: 'https://s.shopee.com.br/8AYeA8w3rt' },
  'corda-violino-dogal-t156sc-soloist-chromesteel-violin-strings-synthetic-gut-ball-end': { mercado_livre: 'https://meli.la/1bLKaTt', shopee: 'https://s.shopee.com.br/8Ks4MRvQWw' },
  'corda-violino-dogal-v21-green-tag-bronze-flatwound-violin-strings': { mercado_livre: 'https://meli.la/2mQtSdv', shopee: 'https://s.shopee.com.br/8VBUYkunBz' },
  'corda-violino-dogal-vivaldi-t81m-violin-strings-mt-stainless-aluminum-silver-syngut': { mercado_livre: 'https://meli.la/1jE2NwH', shopee: 'https://s.shopee.com.br/6VQQBDPZYT' },
  'corda-violino-dogal-vivaldi-t83m-violin-strings-mt-synthetic-gut-and-sterling-silver': { mercado_livre: 'https://meli.la/1omS37w', shopee: 'https://s.shopee.com.br/60U9aIRTZO' },
  'corda-violino-dominante-orchestral': { mercado_livre: 'https://meli.la/1auma3K', shopee: 'https://s.shopee.com.br/5VXsz4FT5q' },
  'corda-violino-dominante-orchestral-novo': { mercado_livre: 'https://meli.la/1SjMyR5', shopee: 'https://s.shopee.com.br/5LESmlG6Qp' },
  'corda-violino-eletrico-aurora': { mercado_livre: 'https://meli.la/1xzS68X', shopee: 'https://s.shopee.com.br/gSdDgX7gs' },
  'corda-violino-eletrico-daddario-ns-contemporary': { mercado_livre: 'https://meli.la/2NZoNeJ', shopee: 'https://s.shopee.com.br/9KkbXaN0Mb' },
  'corda-violino-eletrico-daddario-ns-traditional': { mercado_livre: 'https://meli.la/1TYCnuH', shopee: 'https://s.shopee.com.br/9V41jtMN1c' },
  'corda-violino-erudithus-01': { mercado_livre: 'https://meli.la/1Wsv8Dv', shopee: 'https://s.shopee.com.br/6AnZmbQqER' },
  'corda-violino-eurostring': { mercado_livre: 'https://meli.la/2T8fXh2', shopee: 'https://s.shopee.com.br/9fNRx2DW88' },
  'corda-violino-evah-pirazzi-neo': { mercado_livre: 'https://meli.la/2YGSzUD', shopee: 'https://s.shopee.com.br/3B9yCnFDVq' },
  'corda-violino-for-tune-charm': { mercado_livre: 'https://meli.la/1dM9rsp', shopee: 'https://s.shopee.com.br/9pgs9LCsnB' },
  'corda-violino-giannini-geav': { mercado_livre: 'https://meli.la/313TKjF', shopee: 'https://s.shopee.com.br/3B9yD6pTC6' },
  'corda-violino-jargar-evoke': { mercado_livre: 'https://meli.la/2NCsJiK', shopee: 'https://s.shopee.com.br/30qY0UFqqp' },
  'corda-violino-jargar-superior': { mercado_livre: 'https://meli.la/2dPP5cA', shopee: 'https://s.shopee.com.br/3VmobPDwpw' },
  'corda-violino-jargar-young-talent': { mercado_livre: 'https://meli.la/1uPKBq9', shopee: 'https://s.shopee.com.br/3LTOP6EaAv' },
  'corda-violino-kaplan-golden-spiral-violin-e-strings': { mercado_livre: 'https://meli.la/1sjCsYF', shopee: 'https://s.shopee.com.br/3qPf01CgA2' },
  'corda-violino-larsen-aurora': { mercado_livre: 'https://meli.la/1VLmRFX', shopee: 'https://s.shopee.com.br/3qPf02GXMG' },
  'corda-violino-larsen-il-cannone': { mercado_livre: 'https://meli.la/1B8fGzH', shopee: 'https://s.shopee.com.br/3g6EnjHAhF' },
  'corda-violino-larsen-il-cannone-direct-focused': { mercado_livre: 'https://meli.la/2R5xRw8', shopee: 'https://s.shopee.com.br/3VmobQHo2E' },
  'corda-violino-larsen-il-cannone-direct-focused-solist': { mercado_livre: 'https://meli.la/2wvyGUp', shopee: 'https://s.shopee.com.br/3LTOP7IRND' },
  'corda-violino-larsen-il-cannone-gold': { mercado_livre: 'https://meli.la/2YCrY5e', shopee: 'https://s.shopee.com.br/3B9yCoJ4iC' },
  'corda-violino-larsen-il-cannone-silver': { mercado_livre: 'https://meli.la/1mywyGP', shopee: 'https://s.shopee.com.br/2VuHPbGSvG' },
  'corda-violino-larsen-il-cannone-solist': { mercado_livre: 'https://meli.la/1nYfYTM', shopee: 'https://s.shopee.com.br/2LarDIH6GF' },
  'corda-violino-larsen-original': { mercado_livre: 'https://meli.la/32s3uLe', shopee: 'https://s.shopee.com.br/80FDxhvWlM' },
  'corda-violino-larsen-virtuoso': { mercado_livre: 'https://meli.la/1UGQEhE', shopee: 'https://s.shopee.com.br/8AYeA0utQP' },
  'corda-violino-lenzner-goldbrokat-so-e': { mercado_livre: 'https://meli.la/2sh5we6', shopee: 'https://s.shopee.com.br/8Ks4MJuG5S' },
  'corda-violino-mauro-calixto-padrao': { mercado_livre: 'https://meli.la/1ofUgi9', shopee: 'https://s.shopee.com.br/30qY0nq6X5' },
  'corda-violino-nicola-719-nf-4-4-fiddle-strings-silver-wound': { mercado_livre: 'https://meli.la/23aw7ej', shopee: 'https://s.shopee.com.br/3VmobioCWC' },
  'corda-violino-nig-nve804': { mercado_livre: 'https://meli.la/13heDB5', shopee: 'https://s.shopee.com.br/3LTOPPoprB' },
  'corda-violino-opal-titan': { mercado_livre: 'https://meli.la/2zACjxw', shopee: 'https://s.shopee.com.br/3qPf0KmvqI' },
  'corda-violino-orquezz-pro': { mercado_livre: 'https://meli.la/2CdB4kQ', shopee: 'https://s.shopee.com.br/W9D2FlHOi' },
  'corda-violino-paganini-pe950-aco': { mercado_livre: 'https://meli.la/2FjfqUT', shopee: 'https://s.shopee.com.br/Lpmpwlujh' },
  'corda-violino-paganini-pe980-perlon': { mercado_livre: 'https://meli.la/2XzHG8E', shopee: 'https://s.shopee.com.br/BWMddmY4g' },
  'corda-violino-pirastro-aricore': { mercado_livre: 'https://meli.la/2jrvE6e', shopee: 'https://s.shopee.com.br/1CwRKnBPf' },
  'corda-violino-pirastro-chromcor': { mercado_livre: 'https://meli.la/1PuHjJn', shopee: 'https://s.shopee.com.br/115TcHjWft' },
  'corda-violino-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/286Bx9r', shopee: 'https://s.shopee.com.br/80FDxirCkq' },
  'corda-violino-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/2hxwccV', shopee: 'https://s.shopee.com.br/8AYeA1qZPt' },
  'corda-violino-pirastro-flexocor-permanent': { shopee: 'https://s.shopee.com.br/1BOtpTik2u' },
  'corda-violino-pirastro-insula': { mercado_livre: 'https://meli.la/1Vf6DoM', shopee: 'https://s.shopee.com.br/6VQQBkhS7t' },
  'corda-violino-pirastro-obligato': { mercado_livre: 'https://meli.la/2T28TNk', shopee: 'https://s.shopee.com.br/8Ks4MKpw4w' },
  'corda-violino-pirastro-passione': { mercado_livre: 'https://meli.la/1uXmzpY', shopee: 'https://s.shopee.com.br/907l9tIqcm' },
  'corda-violino-pirastro-passione-solo': { mercado_livre: 'https://meli.la/14zF3KV', shopee: 'https://s.shopee.com.br/9ARBMCIDHp' },
  'corda-violino-pirastro-perpetual': { mercado_livre: 'https://meli.la/2NWWGwR', shopee: 'https://s.shopee.com.br/8fUulHK7Ik' },
  'corda-violino-pirastro-piranito': { mercado_livre: 'https://meli.la/2R46JGc', shopee: 'https://s.shopee.com.br/qm3PykA0s' },
  'corda-violino-pirastro-synoxa': { mercado_livre: 'https://meli.la/1Cifhee', shopee: 'https://s.shopee.com.br/8poKxaJTxn' },
  'corda-violino-pirastro-tonica': { mercado_livre: 'https://meli.la/33wE5Hc', shopee: 'https://s.shopee.com.br/1BOtobVDfx' },
  'corda-violino-pirastro-wondertone-solo': { mercado_livre: 'https://meli.la/1KExL76', shopee: 'https://s.shopee.com.br/9fNRx7GJGy' },
  'corda-violino-prim-heavy': { mercado_livre: 'https://meli.la/2NCuRrg', shopee: 'https://s.shopee.com.br/8poKxbjTbE' },
  'corda-violino-prim-medium': { mercado_livre: 'https://meli.la/2LGfosn', shopee: 'https://s.shopee.com.br/8fUulIk6wD' },
  'corda-violino-pyramid-100-100-aluminum-violin-strings-ball-end': { mercado_livre: 'https://meli.la/1tXKQwc', shopee: 'https://s.shopee.com.br/9ARBMDiCvK' },
  'corda-violino-pyramid-108-100-gold-violin-ball-end': { mercado_livre: 'https://meli.la/1fEBCqk', shopee: 'https://s.shopee.com.br/907l9uiqGJ' },
  'corda-violino-pyramid-130-000-syntha-core-violin-with-plain-1st-ball-end': { mercado_livre: 'https://meli.la/2526qyo', shopee: 'https://s.shopee.com.br/8AYeANm0xA' },
  'corda-violino-smart': { mercado_livre: 'https://meli.la/1KB1vhB', shopee: 'https://s.shopee.com.br/9ARBMFUGlM' },
  'corda-violino-strinberg-vs4': { mercado_livre: 'https://meli.la/2krGsrz', shopee: 'https://s.shopee.com.br/907l9wUu6L' },
  'corda-violino-super-sensitive-red-label': { mercado_livre: 'https://meli.la/2iMFBnZ', shopee: 'https://s.shopee.com.br/8poKxdVXRK' },
  'corda-violino-super-sensitive-sensicore': { mercado_livre: 'https://meli.la/1vZXJEC', shopee: 'https://s.shopee.com.br/8fUulKWAmJ' },
  'corda-violino-thomastik-alphayue': { mercado_livre: 'https://meli.la/1UCh5Ss', shopee: 'https://s.shopee.com.br/1CwQRnKhf' },
  'corda-violino-thomastik-dominant': { mercado_livre: 'https://meli.la/1kVGDBf', shopee: 'https://s.shopee.com.br/AAJiX7Jpfo' },
  'corda-violino-thomastik-dominant-pro': { mercado_livre: 'https://meli.la/2k9GwWH', shopee: 'https://s.shopee.com.br/8VBUZ1Wo7I' },
  'corda-violino-thomastik-evertone': { mercado_livre: 'https://meli.la/1Vzcqj1', shopee: 'https://s.shopee.com.br/60U9apjM8o' },
  'corda-violino-thomastik-infeld-blue': { mercado_livre: 'https://meli.la/2SBiBsY', shopee: 'https://s.shopee.com.br/2qX7od52Pp' },
  'corda-violino-thomastik-peter-infeld-pi': { mercado_livre: 'https://meli.la/1rG6oTF', shopee: 'https://s.shopee.com.br/30qY0w4P4s' },
  'corda-violino-thomastik-prazision': { mercado_livre: 'https://meli.la/19axtMw', shopee: 'https://s.shopee.com.br/3B9yDF3ljv' },
  'corda-violino-thomastik-rondo': { mercado_livre: 'https://meli.la/2zuXVoF', shopee: 'https://s.shopee.com.br/3LTOPY38Oy' },
  'corda-violino-thomastik-rondo-gold': { mercado_livre: 'https://meli.la/1hzFQ74', shopee: 'https://s.shopee.com.br/3Vmobr2V41' },
  'corda-violino-thomastik-spirit': { mercado_livre: 'https://meli.la/1oiDKGR', shopee: 'https://s.shopee.com.br/1BOtoaitKu' },
  'corda-violino-thomastik-superflexible': { mercado_livre: 'https://meli.la/2uRg4JB', shopee: 'https://s.shopee.com.br/BWMckmhMg' },
  'corda-violino-thomastik-ti': { mercado_livre: 'https://meli.la/2QSgBeF', shopee: 'https://s.shopee.com.br/5frJBrBaFr' },
  'corda-violino-thomastik-vision': { mercado_livre: 'https://meli.la/1XyoGNz', shopee: 'https://s.shopee.com.br/4fym01FOHg' },
  'corda-violino-thomastik-vision-solo': { mercado_livre: 'https://meli.la/2VTaWgU', shopee: 'https://s.shopee.com.br/4qICCKEkwj' },
  'corda-violino-thomastik-vision-tit-orq': { mercado_livre: 'https://meli.la/2qERWGP', shopee: 'https://s.shopee.com.br/50bcOdE7bm' },
  'corda-violino-thomastik-vision-tit-solo': { mercado_livre: 'https://meli.la/1CRoyRp', shopee: 'https://s.shopee.com.br/5Av2awDUGp' },
  'corda-violino-warchal-amber': { mercado_livre: 'https://meli.la/1q1MVnq', shopee: 'https://s.shopee.com.br/1qeacq3EVP' },
  'corda-violino-warchal-ametyst': { mercado_livre: 'https://meli.la/2QH3ftu', shopee: 'https://s.shopee.com.br/20y0p92bAS' },
  'corda-violino-warchal-avantgarde-a': { mercado_livre: 'https://meli.la/2aAbKfA', shopee: 'https://s.shopee.com.br/2BHR1S1xpV' },
  'corda-violino-warchal-brilliant': { mercado_livre: 'https://meli.la/2qLgYjw', shopee: 'https://s.shopee.com.br/2LarDl1KUY' },
  'corda-violino-warchal-brilliant-vintage': { mercado_livre: 'https://meli.la/1jaa8HV', shopee: 'https://s.shopee.com.br/2VuHQ40h9b' },
  'corda-violino-warchal-karneol': { mercado_livre: 'https://meli.la/24canT6', shopee: 'https://s.shopee.com.br/1BOtpdaAHB' },
  'corda-violino-warchal-russian-a': { mercado_livre: 'https://meli.la/12HAWMB', shopee: 'https://s.shopee.com.br/gSdEic4I6' },
  'corda-violino-warchal-the-beast': { mercado_livre: 'https://meli.la/2EuvriN', shopee: 'https://s.shopee.com.br/qm3R1bQx9' },
  'corda-violino-warchal-timbre': { mercado_livre: 'https://meli.la/139tAL1', shopee: 'https://s.shopee.com.br/Lpmq6dKy4' },
  'corda-violoncelo-daddario-helicore': { mercado_livre: 'https://meli.la/1wsb4qj', shopee: 'https://s.shopee.com.br/gSdDVkMk1' },
  'corda-violoncelo-daddario-kaplan': { mercado_livre: 'https://meli.la/2Z4rkeq', shopee: 'https://s.shopee.com.br/qm3PojjP2' },
  'corda-violoncelo-daddario-prelude': { mercado_livre: 'https://meli.la/1TjjsJx', shopee: 'https://s.shopee.com.br/1BOtoQiSj8' },
  'corda-violoncelo-jargar-classic': { mercado_livre: 'https://meli.la/2DiE1gk', shopee: 'https://s.shopee.com.br/115Tc7j647' },
  'corda-violoncelo-jargar-superior': { mercado_livre: 'https://meli.la/24uSReW', shopee: 'https://s.shopee.com.br/1LiK0kPtTx' },
  'corda-violoncelo-larsen-magnacore': { mercado_livre: 'https://meli.la/2RAzULL', shopee: 'https://s.shopee.com.br/1W1kD0DGvG' },
  'corda-violoncelo-larsen-original': { mercado_livre: 'https://meli.la/2DTjsDo', shopee: 'https://s.shopee.com.br/9V41jiQkGR' },
  'corda-violoncelo-larsen-soloist': { mercado_livre: 'https://meli.la/2EH7UJB', shopee: 'https://s.shopee.com.br/1LiK0hDuGF' },
  'corda-violoncelo-larsen-sovereign': { mercado_livre: 'https://meli.la/2NHBh6f', shopee: 'https://s.shopee.com.br/6AnZn8iinr' },
  'corda-violoncelo-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/12qveGY', shopee: 'https://s.shopee.com.br/3Vmoaha3IH' },
  'corda-violoncelo-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/2sWrDtE', shopee: 'https://s.shopee.com.br/3g6En0ZPxK' },
  'corda-violoncelo-pirastro-obligato': { mercado_livre: 'https://meli.la/12Sb3LW', shopee: 'https://s.shopee.com.br/3qPezJYmcN' },
  'corda-violoncelo-pirastro-passione': { mercado_livre: 'https://meli.la/1Lx5emM', shopee: 'https://s.shopee.com.br/LpmotldPv' },
  'corda-violoncelo-pirastro-perpetual': { mercado_livre: 'https://meli.la/331uMgJ', shopee: 'https://s.shopee.com.br/3LTOOOagdE' },
  'corda-violoncelo-thomastik-dominant': { mercado_livre: 'https://meli.la/27fbHk9', shopee: 'https://s.shopee.com.br/4VfLmXWFGR' },
  'corda-violoncelo-thomastik-peter-infeld': { mercado_livre: 'https://meli.la/1hsS7zU', shopee: 'https://s.shopee.com.br/5frJCDkcom' },
  'corda-violoncelo-thomastik-rondo': { mercado_livre: 'https://meli.la/2E5LTHw', shopee: 'https://s.shopee.com.br/AAJiWwOCud' },
  'corda-violoncelo-thomastik-rondo-experience': { mercado_livre: 'https://meli.la/1NQYebH', shopee: 'https://s.shopee.com.br/5qAjOWjzTp' },
  'corda-violoncelo-thomastik-spirocore-tungsten': { mercado_livre: 'https://meli.la/1noU9ub', shopee: 'https://s.shopee.com.br/AKd8jFNZZc' },
  'corda-violoncelo-thomastik-versum': { mercado_livre: 'https://meli.la/24t9r69', shopee: 'https://s.shopee.com.br/AUwYvYMwEf' },
  'corda-violoncelo-thomastik-versum-solo': { mercado_livre: 'https://meli.la/2N15yjd', shopee: 'https://s.shopee.com.br/A00IKdOqFa' },
  'espaleira-bonmusica-violino': { mercado_livre: 'https://meli.la/2phJoBs', shopee: 'https://s.shopee.com.br/A00IKt5BAv' },
  'espaleira-everest-violino': { mercado_livre: 'https://meli.la/1i2eZZ8', shopee: 'https://s.shopee.com.br/AKd8jV3uV1' },
  'espaleira-kun-bravo-violino': { mercado_livre: 'https://meli.la/2MAR25s', shopee: 'https://s.shopee.com.br/8Ks4LoPGUF' },
  'espaleira-kun-collapsible-violino': { mercado_livre: 'https://meli.la/1QPHgD9', shopee: 'https://s.shopee.com.br/8Ks4LpBWYZ' },
  'espaleira-kun-original-violino': { mercado_livre: 'https://meli.la/32NZD1r', shopee: 'https://s.shopee.com.br/8VBUY7Od9G' },
  'espaleira-mach-one-maple-violino': { mercado_livre: 'https://meli.la/1xR5WSX', shopee: 'https://s.shopee.com.br/AUwYvo3HA2' },
  'espaleira-pirastro-korfkerrest': { mercado_livre: 'https://meli.la/1q8uoGY', shopee: 'https://s.shopee.com.br/1CwQWTe4Q' },
  'espaleira-playonair-violino': { mercado_livre: 'https://meli.la/193huip', shopee: 'https://s.shopee.com.br/115TcMPq2e' },
  'espaleira-viva-la-musica-violino': { mercado_livre: 'https://meli.la/2LhgLpW', shopee: 'https://s.shopee.com.br/BWMcpT0jT' },
  'espaleira-wolf-forte-secondo-violino': { mercado_livre: 'https://meli.la/1Duu4uP', shopee: 'https://s.shopee.com.br/AAJiXC4Xpw' },
  'espigao-fibra-de-carbono-contrabaixo-acustico': { mercado_livre: 'https://meli.la/1zkZg49', shopee: 'https://s.shopee.com.br/8AYe9jSuEu' },
  'estojo-bam-hightech-contoured-violino': { mercado_livre: 'https://meli.la/1LrRm6p', shopee: 'https://s.shopee.com.br/5LESmTEA6h' },
  'estojo-bobelock-half-moon-violino': { mercado_livre: 'https://meli.la/1mRW4fd', shopee: 'https://s.shopee.com.br/7pvnl44e2C' },
  'estojo-gewa-pure-violino': { mercado_livre: 'https://meli.la/2czrCd2', shopee: 'https://s.shopee.com.br/2VuHPHOXnl' },
  'estojo-jakob-winter-violino': { mercado_livre: 'https://meli.la/34fLZmC', shopee: 'https://s.shopee.com.br/20y0oMQRog' },
  'estojo-musafia-violino': { mercado_livre: 'https://meli.la/28ADPRb', shopee: 'https://s.shopee.com.br/2LarCyPB8i' },
  'estojo-pedi-violino': { mercado_livre: 'https://meli.la/2HM98gp', shopee: 'https://s.shopee.com.br/2BHR0fPoTj' },
  'estojo-protec-max-violino': { mercado_livre: 'https://meli.la/2CNZbAM', shopee: 'https://s.shopee.com.br/1gLAPkRiUe' },
  'estojo-superlight-violino': { mercado_livre: 'https://meli.la/2hQResA', shopee: 'https://s.shopee.com.br/AKd8jglWIS' },
  'estojo-violino-abs-rigido': { mercado_livre: 'https://meli.la/2dW8kTj', shopee: 'https://s.shopee.com.br/8poL0RmlSM' },
  'estojo-violino-dasons-termico': { mercado_livre: 'https://meli.la/1SBxAm6', shopee: 'https://s.shopee.com.br/9ARBP3lUmO' },
  'estojo-violino-gota-termico-orquezz': { mercado_livre: 'https://meli.la/1gzofH2', shopee: 'https://s.shopee.com.br/9V41nfkE6Q' },
  'estojo-violino-retangular-termico-orquezz': { mercado_livre: 'https://meli.la/2Zo3qAw', shopee: 'https://s.shopee.com.br/9KkbbMkrRP' },
  'estojo-violino-tarttan-standard': { mercado_livre: 'https://meli.la/1eaFbBg', shopee: 'https://s.shopee.com.br/907lCkm87N' },
  'queixeira-berber-violino-viola': { mercado_livre: 'https://meli.la/1Vo5ouc', shopee: 'https://s.shopee.com.br/1BOtog7L49' },
  'queixeira-flesch-central-violino': { mercado_livre: 'https://meli.la/1dmseCD', shopee: 'https://s.shopee.com.br/1CwQXBmQs' },
  'queixeira-guarneri-violino-ebano': { mercado_livre: 'https://meli.la/1xCrAdm', shopee: 'https://s.shopee.com.br/1BOtofPChh' },
  'queixeira-kaufman-violino': { mercado_livre: 'https://meli.la/1i7fDsM', shopee: 'https://s.shopee.com.br/W9D1S9sPx' },
  'queixeira-sas-violino': { mercado_livre: 'https://meli.la/1kPAUSJ', shopee: 'https://s.shopee.com.br/BWMcqB95v' },
  'queixeira-teka-violino': { mercado_livre: 'https://meli.la/22R1jxs', shopee: 'https://s.shopee.com.br/gSdDkR6ic' },
  'queixeira-vermeer-violino': { mercado_livre: 'https://meli.la/2Nh9ZYr', shopee: 'https://s.shopee.com.br/115TcN7yP6' },
  'queixeira-wittner-side-mount-violino': { mercado_livre: 'https://meli.la/1SNJprb', shopee: 'https://s.shopee.com.br/7pvnkwYgeO' },
  'quiver-couro-arco-contrabaixo-acustico': { mercado_livre: 'https://meli.la/13ARoec', shopee: 'https://s.shopee.com.br/1CwQl5zKX' },
  'suporte-pedestal-dobravel-contrabaixo-acustico': { mercado_livre: 'https://meli.la/29qsQTa', shopee: 'https://s.shopee.com.br/BWMd45LzY' },
  'surdina-artino-practice-mute-violino': { mercado_livre: 'https://meli.la/1Mzn7zr', shopee: 'https://s.shopee.com.br/7KzXAGPidh' },
  'violino-4-4-iniciante-estudante': { mercado_livre: 'https://meli.la/2Ex4hMT', shopee: 'https://s.shopee.com.br/AAJiXNm9dT' },
  'violino-4-4-madeira-macica-estudante': { mercado_livre: 'https://meli.la/1rPkUJ6', shopee: 'https://s.shopee.com.br/9fNRwSo3eO' },
  'violino-barroco-setup-historico': { mercado_livre: 'https://meli.la/2FFzgaG', shopee: 'https://s.shopee.com.br/5frJB7pgNL' },
  'violino-eletrico-corpo-solido': { mercado_livre: 'https://meli.la/2aouULm', shopee: 'https://s.shopee.com.br/8poKwxQMsy' },
  'violino-eletroacustico-hibrido-profissional': { mercado_livre: 'https://meli.la/1kvtGJQ', shopee: 'https://s.shopee.com.br/8fUukeR0Dx' },
  'violino-intermediario-madeira-envelhecida': { mercado_livre: 'https://meli.la/1yPCTeq', shopee: 'https://s.shopee.com.br/6L6zyLn91P' },
  'violino-luthier-artesanal-brasileiro': { mercado_livre: 'https://meli.la/1mLajMy', shopee: 'https://s.shopee.com.br/5LESmVqx3F' },
  'violino-master-europeu-luthier': { mercado_livre: 'https://meli.la/28QRifW', shopee: 'https://s.shopee.com.br/5qAjNQp32M' },
  'violino-profissional-verniz-a-oleo': { mercado_livre: 'https://meli.la/1n3zGSv', shopee: 'https://s.shopee.com.br/5VXsyoqJiG' },
};

const STORE_ORDER: readonly StoreKey[] = ['amazon', 'mercado_livre', 'shopee', 'ebay'];

const STORE_LABELS: Record<StoreKey, string> = {
  amazon: 'Amazon Brasil',
  mercado_livre: 'Mercado Livre',
  shopee: 'Shopee Brasil',
  ebay: 'eBay',
};

function slugifyForMercadoLivre(term: string): string {
  return term
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isAmazonAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('amzn.to/') || lower.includes(`tag=${AMAZON_BR_TAG}`);
}

function isMercadoLivreAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('meli.la/') || lower.includes('mercadolivre.com/sec/');
}

function isShopeeAffiliate(url: string): boolean {
  return url.toLowerCase().includes('s.shopee.com.br/');
}

function isEbayAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('ebay.us/') || lower.includes(`campid=${EBAY_CAMPAIGN_ID}`);
}

function cleanUrl(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return null;
  return trimmed;
}

const NON_STRING_CATEGORY_GUARD_RE =
  /\b(breu|rosin|cavalete|bridge|espaleira|shoulder\s*rest|queixeira|chinrest|arco|bow|estojo|case|bag|capa|captador|pickup|espigao|endpin|suporte|stand|pedestal|quiver|surdina|mute)\b/i;

const NON_VIOLIN_STRING_GUARD_RE =
  /\b(viola|cello|violoncelo|contrabaixo|double\s*bass|bass|eletrico|electric)\b/i;

export function buildMusicFourStoreLinks(input: {
  name: string;
  searchTerm: string;
  slug: string;
  category?: string;
  allowPdfStringMap?: boolean;
  existingLinks?: Partial<Record<StoreKey, string>> | null;
}): MusicStoreLink[] {
  const existing = input.existingLinks ?? null;
  const safeSearch = input.searchTerm.trim() || input.name.trim();
  const categoryAllowed =
    input.allowPdfStringMap !== undefined
      ? input.allowPdfStringMap
      : !input.category || input.category === 'cordas';
  const searchLooksLikeViolinString =
    categoryAllowed &&
    !NON_STRING_CATEGORY_GUARD_RE.test(safeSearch) &&
    !NON_STRING_CATEGORY_GUARD_RE.test(input.name) &&
    !NON_VIOLIN_STRING_GUARD_RE.test(safeSearch) &&
    !NON_VIOLIN_STRING_GUARD_RE.test(input.name);
  const pdfLinks = searchLooksLikeViolinString ? findPdfAffiliateLinks(input.name) : null;
  const encodedSearch = encodeURIComponent(safeSearch);
  const mlSlug = slugifyForMercadoLivre(safeSearch) || slugifyForMercadoLivre(input.slug);
  const generatedCandidateKeys = [
    slugifyForMercadoLivre(input.slug),
    mlSlug,
    mlSlug.replace(/-contrabaixo-acustico-3-4$/, ''),
    mlSlug.replace(/-3-4$/, ''),
    mlSlug.replace(/-light$/, ''),
  ];
  const generatedLinks =
    generatedCandidateKeys
      .filter((candidate, index, keys) => candidate && keys.indexOf(candidate) === index)
      .map((candidate) => GENERATED_AFFILIATE_SHORTLINKS[candidate])
      .find((candidate) => candidate !== undefined) ??
    null;
  const shopeeSubId = (slugifyForMercadoLivre(input.slug || safeSearch) || 'portalnkl').slice(0, 40);
  const customId = encodeURIComponent((input.slug || safeSearch).slice(0, 40));

  const resolved: Record<StoreKey, MusicStoreLink> = {
    amazon: (() => {
      const candidate = cleanUrl(existing?.amazon);
      if (candidate && isAmazonAffiliate(candidate)) {
        return { store: 'amazon', label: STORE_LABELS.amazon, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.amazon);
      if (pdfCandidate && isAmazonAffiliate(pdfCandidate)) {
        return { store: 'amazon', label: STORE_LABELS.amazon, url: pdfCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'amazon',
        label: STORE_LABELS.amazon,
        url: `https://www.amazon.com.br/s?k=${encodedSearch}&tag=${AMAZON_BR_TAG}&linkCode=ll2`,
        isDirectAffiliate: true,
      };
    })(),

    mercado_livre: (() => {
      const candidate = cleanUrl(existing?.mercado_livre);
      if (candidate && isMercadoLivreAffiliate(candidate)) {
        return { store: 'mercado_livre', label: STORE_LABELS.mercado_livre, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.mercado_livre);
      if (pdfCandidate && isMercadoLivreAffiliate(pdfCandidate)) {
        return { store: 'mercado_livre', label: STORE_LABELS.mercado_livre, url: pdfCandidate, isDirectAffiliate: true };
      }
      const generatedCandidate = cleanUrl(generatedLinks?.mercado_livre);
      if (generatedCandidate && isMercadoLivreAffiliate(generatedCandidate)) {
        return { store: 'mercado_livre', label: STORE_LABELS.mercado_livre, url: generatedCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'mercado_livre',
        label: STORE_LABELS.mercado_livre,
        url: `https://lista.mercadolivre.com.br/${mlSlug}`,
        isDirectAffiliate: false,
      };
    })(),

    shopee: (() => {
      const candidate = cleanUrl(existing?.shopee);
      if (candidate && isShopeeAffiliate(candidate)) {
        return { store: 'shopee', label: STORE_LABELS.shopee, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.shopee);
      if (pdfCandidate && isShopeeAffiliate(pdfCandidate)) {
        return { store: 'shopee', label: STORE_LABELS.shopee, url: pdfCandidate, isDirectAffiliate: true };
      }
      const generatedCandidate = cleanUrl(generatedLinks?.shopee);
      if (generatedCandidate && isShopeeAffiliate(generatedCandidate)) {
        return { store: 'shopee', label: STORE_LABELS.shopee, url: generatedCandidate, isDirectAffiliate: true };
      }
      const shopeeOrigin = `https://shopee.com.br/search?keyword=${encodedSearch}`;
      return {
        store: 'shopee',
        label: STORE_LABELS.shopee,
        url: `https://s.shopee.com.br/an_redir?origin_link=${encodeURIComponent(shopeeOrigin)}&affiliate_id=${SHOPEE_AFFILIATE_ID}&sub_id=${encodeURIComponent(shopeeSubId)}`,
        isDirectAffiliate: true,
      };
    })(),

    ebay: (() => {
      const candidate = cleanUrl(existing?.ebay);
      if (candidate && isEbayAffiliate(candidate)) {
        return { store: 'ebay', label: STORE_LABELS.ebay, url: candidate, isDirectAffiliate: true };
      }
      const pdfCandidate = cleanUrl(pdfLinks?.ebay);
      if (pdfCandidate && isEbayAffiliate(pdfCandidate)) {
        return { store: 'ebay', label: STORE_LABELS.ebay, url: pdfCandidate, isDirectAffiliate: true };
      }
      return {
        store: 'ebay',
        label: STORE_LABELS.ebay,
        url: `https://www.ebay.com/sch/i.html?_nkw=${encodedSearch}&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=${EBAY_CAMPAIGN_ID}&customid=${customId}&toolid=10001&mkevt=1`,
        isDirectAffiliate: true,
      };
    })(),
  };

  return STORE_ORDER.map((store) => resolved[store]);
}
