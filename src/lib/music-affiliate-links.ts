import { findPdfAffiliateLinks } from './music-pdf-affiliate-map';

export const AMAZON_BR_TAG = 'nicolassan02d-20';
export const EBAY_CAMPAIGN_ID = '5339144991';
export const SHOPEE_AFFILIATE_ID = '18393580594';

export type StoreKey = 'amazon' | 'mercado_livre' | 'shopee' | 'ebay' | 'aliexpress';

export type MusicStoreLink = {
  store: StoreKey;
  label: string;
  url: string;
  isDirectAffiliate: boolean;
  warningBadge?: string;
};

// Verified direct affiliate shortlinks generated via Mercado Livre (cordasthomastik)
// and Shopee (an_18393580594) official link builders.
const GENERATED_AFFILIATE_SHORTLINKS: Record<string, { mercado_livre?: string; shopee?: string; aliexpress?: string }> = {
  'acessorio-afinador-clip-korg': { mercado_livre: 'https://meli.la/2Z8pZQ7', aliexpress: 'https://s.click.aliexpress.com/e/_c2vbTiQq' },
  'acessorio-boveda-49': { mercado_livre: 'https://meli.la/1BzcFsB', aliexpress: 'https://s.click.aliexpress.com/e/_c4KTKV6w' },
  'acessorio-bow-grip-cello': { mercado_livre: 'https://meli.la/11UYoYk', aliexpress: 'https://s.click.aliexpress.com/e/_c3cpqxHu' },
  'acessorio-bow-hold-buddies': { mercado_livre: 'https://meli.la/1cfnKEi', aliexpress: 'https://s.click.aliexpress.com/e/_c3QvYfOE' },
  'acessorio-capa-termica-estojo': { mercado_livre: 'https://meli.la/2tbqXNp', aliexpress: 'https://s.click.aliexpress.com/e/_c4qHoqmm' },
  'acessorio-clipe-partitura': { mercado_livre: 'https://meli.la/1RNH9QE', aliexpress: 'https://s.click.aliexpress.com/e/_c4VOFUP0' },
  'acessorio-cravelhas-wittner-finetune': { mercado_livre: 'https://meli.la/1Nn1mF2', aliexpress: 'https://s.click.aliexpress.com/e/_c31ecHQS' },
  'acessorio-eliminador-lobo': { mercado_livre: 'https://meli.la/1PEmie3', aliexpress: 'https://s.click.aliexpress.com/e/_c4nRWao2' },
  'acessorio-espigao-fibra-carbono': { mercado_livre: 'https://meli.la/2YVYTyv', aliexpress: 'https://s.click.aliexpress.com/e/_c4O2irgm' },
  'acessorio-estandarte-wittner-ultralight': { mercado_livre: 'https://meli.la/1Wq7rx5', aliexpress: 'https://s.click.aliexpress.com/e/_c3wQf6Xs' },
  'acessorio-estante-manhasset-m48': { mercado_livre: 'https://meli.la/1ScVq1C', aliexpress: 'https://s.click.aliexpress.com/e/_c41fR5ai' },
  'acessorio-estante-partitura-dobravel': { mercado_livre: 'https://meli.la/1E3BWae', aliexpress: 'https://s.click.aliexpress.com/e/_c4FGtA2A' },
  'acessorio-estante-reforcada-intermediaria': { mercado_livre: 'https://meli.la/1XFSAqc', aliexpress: 'https://s.click.aliexpress.com/e/_c3dy4hiw' },
  'acessorio-fita-marcadora-braco': { mercado_livre: 'https://meli.la/1moeu6r', aliexpress: 'https://s.click.aliexpress.com/e/_c3yr2qU6' },
  'acessorio-flanela-microfibra': { mercado_livre: 'https://meli.la/1TUvhCy', aliexpress: 'https://s.click.aliexpress.com/e/_c4D2b5to' },
  'acessorio-higrometro-digital': { mercado_livre: 'https://meli.la/2Gt8EXE', aliexpress: 'https://s.click.aliexpress.com/e/_c3KeIvPc' },
  'acessorio-limpador-verniz-pirastro': { mercado_livre: 'https://meli.la/1R4q3Ws', aliexpress: 'https://s.click.aliexpress.com/e/_c2yWItrG' },
  'acessorio-lubrificante-cravelhas-peg-drops': { mercado_livre: 'https://meli.la/2t3R4Ah', aliexpress: 'https://s.click.aliexpress.com/e/_c3IvUjX8' },
  'acessorio-luminaria-led-km': { mercado_livre: 'https://meli.la/2kfqL4j', aliexpress: 'https://s.click.aliexpress.com/e/_c4qfE9B4' },
  'acessorio-metronomo-wittner': { mercado_livre: 'https://meli.la/1pMkz7F', aliexpress: 'https://s.click.aliexpress.com/e/_c3oJdgX0' },
  'acessorio-microafinadores-wittner': { mercado_livre: 'https://meli.la/1Rc2HaV', aliexpress: 'https://s.click.aliexpress.com/e/_c4PBT3aK' },
  'acessorio-pano-algodao-camurca': { mercado_livre: 'https://meli.la/14Qr5B3', aliexpress: 'https://s.click.aliexpress.com/e/_c41Zv7vu' },
  'acessorio-pano-seda-tampo': { mercado_livre: 'https://meli.la/2eWXCAJ', aliexpress: 'https://s.click.aliexpress.com/e/_c3LhGfMe' },
  'acessorio-pasta-cravelhas-hill': { mercado_livre: 'https://meli.la/1Mn5W6n', aliexpress: 'https://s.click.aliexpress.com/e/_c3Td3V22' },
  'acessorio-pente-raspador-breu': { mercado_livre: 'https://meli.la/23J516q', aliexpress: 'https://s.click.aliexpress.com/e/_c39QcUeI' },
  'acessorio-polidor-super-nikco': { mercado_livre: 'https://meli.la/1MJydcs', aliexpress: 'https://s.click.aliexpress.com/e/_c3W8VAo6' },
  'acessorio-preamp-fishman-platinum': { mercado_livre: 'https://meli.la/2fnuNYb', aliexpress: 'https://s.click.aliexpress.com/e/_c3wHDHwi' },
  'acessorio-protetor-espigao-rock-stop': { mercado_livre: 'https://meli.la/2Zm9vvj', aliexpress: 'https://s.click.aliexpress.com/e/_c2y0ggow' },
  'acessorio-quiver-couro-contrabaixo': { mercado_livre: 'https://meli.la/1bJhFyd', aliexpress: 'https://s.click.aliexpress.com/e/_c3YSrbDu' },
  'acessorio-suporte-hercules': { mercado_livre: 'https://meli.la/2TtUgPW', aliexpress: 'https://s.click.aliexpress.com/e/_c34AVck6' },
  'acessorio-surdina-estudo-artino': { mercado_livre: 'https://meli.la/29TDrSZ', aliexpress: 'https://s.click.aliexpress.com/e/_c2ynHhGI' },
  'acessorio-surdina-orquestra-tourte': { mercado_livre: 'https://meli.la/2vYtUAJ', aliexpress: 'https://s.click.aliexpress.com/e/_c3PZqaRo' },
  'acessorio-tira-lobo-cello-latao': { mercado_livre: 'https://meli.la/178HQQy', aliexpress: 'https://s.click.aliexpress.com/e/_c4BfuGfs' },
  'acessorio-tubo-porta-arco': { mercado_livre: 'https://meli.la/1LYDQgf', aliexpress: 'https://s.click.aliexpress.com/e/_c3eJFqka' },
  'acessorio-tubo-protetor-cordas': { mercado_livre: 'https://meli.la/2bLs6ux', aliexpress: 'https://s.click.aliexpress.com/e/_c3LJwsSQ' },
  'acessorio-umidificador-dampit': { mercado_livre: 'https://meli.la/1CJvLmu', aliexpress: 'https://s.click.aliexpress.com/e/_c426ZjTy' },
  'apoio-espigao-black-hole': { mercado_livre: 'https://meli.la/2PsvC5X', aliexpress: 'https://s.click.aliexpress.com/e/_c3Wi7rrU' },
  'apoio-espigao-borracha-simples': { mercado_livre: 'https://meli.la/31Th57j', aliexpress: 'https://s.click.aliexpress.com/e/_c3ZuJ9Bk' },
  'apoio-espigao-cinta-xeros': { mercado_livre: 'https://meli.la/1H1baBp', aliexpress: 'https://s.click.aliexpress.com/e/_c3HOHQYK' },
  'apoio-espigao-rock-stop': { mercado_livre: 'https://meli.la/1AJaXTb', aliexpress: 'https://s.click.aliexpress.com/e/_c3a7zcmO' },
  'arco-alemao-contrabaixo-acustico': { mercado_livre: 'https://meli.la/1QRBRBn', shopee: 'https://s.shopee.com.br/1BOtosoosC', aliexpress: 'https://s.click.aliexpress.com/e/_c3D1XskK' },
  'arco-arcus-s-m-t-fibra-carbono-elite': { mercado_livre: 'https://meli.la/2F3CreG', aliexpress: 'https://s.click.aliexpress.com/e/_c3phw4QW' },
  'arco-ary-france-pernambuco': { mercado_livre: 'https://meli.la/2RBezmB', shopee: 'https://s.shopee.com.br/5Av2a9OLN9', aliexpress: 'https://s.click.aliexpress.com/e/_c2uVJ7KE' },
  'arco-autor-brasileiro-pau-brasil': { mercado_livre: 'https://meli.la/1yvYkQL', aliexpress: 'https://s.click.aliexpress.com/e/_c3ZcgIwq' },
  'arco-codabow-diamond-gx-marquise': { mercado_livre: 'https://meli.la/1yhqkqi', aliexpress: 'https://s.click.aliexpress.com/e/_c4LZePrk' },
  'arco-codabow-diamond-nx': { mercado_livre: 'https://meli.la/2pUxZPq', shopee: 'https://s.shopee.com.br/7VIxMKZxKM', aliexpress: 'https://s.click.aliexpress.com/e/_c4l4rypU' },
  'arco-contrabaixo-alemao-pernambuco': { mercado_livre: 'https://meli.la/28pBkPe', shopee: 'https://s.shopee.com.br/5VXsymDWli', aliexpress: 'https://s.click.aliexpress.com/e/_c3XXM2Xg' },
  'arco-contrabaixo-alemao-pernambuco-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3XXM2Xg' },
  'arco-contrabaixo-frances-fibra-carbono': { mercado_livre: 'https://meli.la/1t1uKYV', shopee: 'https://s.shopee.com.br/5frJB5CtQj', aliexpress: 'https://s.click.aliexpress.com/e/_c4DSy3j4' },
  'arco-contrabaixo-frances-fibra-carbono-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4DSy3j4' },
  'arco-dorfler-pernambuco': { mercado_livre: 'https://meli.la/17LqGfY', shopee: 'https://s.shopee.com.br/50bcNqOyi6', aliexpress: 'https://s.click.aliexpress.com/e/_c4snCxeE' },
  'arco-fibra-carbono-nucleo-madeira-hibrido-violino': { mercado_livre: 'https://meli.la/2LmLctf', aliexpress: 'https://s.click.aliexpress.com/e/_c3s1ORHY' },
  'arco-fiddlerman-fibra-de-carbono': { mercado_livre: 'https://meli.la/2iWqTfe', shopee: 'https://s.shopee.com.br/7KzXA1aafL', aliexpress: 'https://s.click.aliexpress.com/e/_c4TDJvuA' },
  'arco-frances-pernambuco-contrabaixo': { mercado_livre: 'https://meli.la/1MicN5x', shopee: 'https://s.shopee.com.br/1LiK1BoBXD', aliexpress: 'https://s.click.aliexpress.com/e/_c2zQAQng' },
  'arco-frances-pernambuco-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c2zQAQng' },
  'arco-glasser-fibra-de-vidro-violino': { mercado_livre: 'https://meli.la/27m34EQ', aliexpress: 'https://s.click.aliexpress.com/e/_c3EvPzcq' },
  'arco-jonpaul-fibra-de-carbono': { mercado_livre: 'https://meli.la/1hHiSHS', shopee: 'https://s.shopee.com.br/4qICBXPc33', aliexpress: 'https://s.click.aliexpress.com/e/_c3mMnBuW' },
  'arco-macaranduba-estudante-violino': { mercado_livre: 'https://meli.la/1U6ca1z', aliexpress: 'https://s.click.aliexpress.com/e/_c3oWuxii' },
  'arco-macaranduba-oficina-violino': { mercado_livre: 'https://meli.la/1jCszz5', aliexpress: 'https://s.click.aliexpress.com/e/_c35GoxIw' },
  'arco-pau-brasil-verdadeiro-violino': { mercado_livre: 'https://meli.la/2MrtpmB', aliexpress: 'https://s.click.aliexpress.com/e/_c2wDn86W' },
  'arco-violino-arcos-brasil-pernambuco': { mercado_livre: 'https://meli.la/2XxoBeb', shopee: 'https://s.shopee.com.br/7fcNYdZJzN', aliexpress: 'https://s.click.aliexpress.com/e/_c30ARw70' },
  'arco-violino-fibra-de-carbono': { mercado_livre: 'https://meli.la/2kt8B3V', shopee: 'https://s.shopee.com.br/W9D1g45Je', aliexpress: 'https://s.click.aliexpress.com/e/_c3PrD5jU' },
  'arco-violino-fibra-de-carbono-estudante': { mercado_livre: 'https://meli.la/2GHzE8v', shopee: 'https://s.shopee.com.br/5LESmSNi2D', aliexpress: 'https://s.click.aliexpress.com/e/_c3L1ZwXs' },
  'arco-violino-fibra-de-carbono-profissional': { mercado_livre: 'https://meli.la/2WEgATR', shopee: 'https://s.shopee.com.br/LpmpN4ied', aliexpress: 'https://s.click.aliexpress.com/e/_c3draHSE' },
  'arco-violino-pau-brasil': { mercado_livre: 'https://meli.la/2DWF9Y2', shopee: 'https://s.shopee.com.br/2BHR0jxjw0', aliexpress: 'https://s.click.aliexpress.com/e/_c4kZEZSw' },
  'arco-violino-pernambuco-master-arcos-brasil': { mercado_livre: 'https://meli.la/222fYcn', shopee: 'https://s.shopee.com.br/7Ag6xibE0K', aliexpress: 'https://s.click.aliexpress.com/e/_c3jz1HAw' },
  'arco-violino-pernambuco-profissional': { mercado_livre: 'https://meli.la/2f7Lpyd', shopee: 'https://s.shopee.com.br/1LiK1Dw6ja', aliexpress: 'https://s.click.aliexpress.com/e/_c36pu4YE' },
  'arco-violoncelo-pernambuco-profissional': { mercado_livre: 'https://meli.la/1f96QrU', shopee: 'https://s.shopee.com.br/5qAjNOCG5k', aliexpress: 'https://s.click.aliexpress.com/e/_c37Zgv0e' },
  'bag-acolchoado-contrabaixo-acustico-3-4': { mercado_livre: 'https://meli.la/11MwqRs', shopee: 'https://s.shopee.com.br/9ARBLZP6D4', aliexpress: 'https://s.click.aliexpress.com/e/_c3Qu2GT0' },
  'bag-capa-acolchoada-contrabaixo-acustico': { mercado_livre: 'https://meli.la/1pvRfPb', shopee: 'https://s.shopee.com.br/AUwYvzksxV', aliexpress: 'https://s.click.aliexpress.com/e/_c3dIvCEq' },
  'bag-capa-acolchoada-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3dIvCEq' },
  'breu-antonella': { mercado_livre: 'https://meli.la/2FBrEG6', aliexpress: 'https://s.click.aliexpress.com/e/_c3IU1u46' },
  'breu-carlsson-contrabaixo': { mercado_livre: 'https://meli.la/1xratbz', shopee: 'https://s.shopee.com.br/4B2VNfvVX9', aliexpress: 'https://s.click.aliexpress.com/e/_c3tqQe9k' },
  'breu-carlsson-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3tqQe9k' },
  'breu-cecilia-andrea-a-piacere': { mercado_livre: 'https://meli.la/2a6TWkF', aliexpress: 'https://s.click.aliexpress.com/e/_c4Er9nd0' },
  'breu-cecilia-andrea-sanctus': { mercado_livre: 'https://meli.la/1BrvAs5', aliexpress: 'https://s.click.aliexpress.com/e/_c2xyQRTG' },
  'breu-cecilia-andrea-solo': { mercado_livre: 'https://meli.la/11xM7Cb', aliexpress: 'https://s.click.aliexpress.com/e/_c4mfehoI' },
  'breu-cecilia-signature-formula-violino': { mercado_livre: 'https://meli.la/1fUkCUW', aliexpress: 'https://s.click.aliexpress.com/e/_c4bP2JDo' },
  'breu-coutinho-claro': { mercado_livre: 'https://meli.la/25m4Qna', aliexpress: 'https://s.click.aliexpress.com/e/_c40lnk86' },
  'breu-coutinho-escuro': { mercado_livre: 'https://meli.la/11udt7N', aliexpress: 'https://s.click.aliexpress.com/e/_c3vpfy3s' },
  'breu-daddario-kaplan-artcraft': { mercado_livre: 'https://meli.la/2Mt5JRq', shopee: 'https://s.shopee.com.br/3VmoaRy2sx', aliexpress: 'https://s.click.aliexpress.com/e/_c3hacgiO' },
  'breu-daddario-kaplan-artcraft-dark': { mercado_livre: 'https://meli.la/1bzWvLd', aliexpress: 'https://s.click.aliexpress.com/e/_c4mBHEgE' },
  'breu-daddario-kaplan-artcraft-light': { aliexpress: 'https://s.click.aliexpress.com/e/_c2vJcJHu' },
  'breu-daddario-kaplan-premium': { mercado_livre: 'https://meli.la/2g2RLoa', aliexpress: 'https://s.click.aliexpress.com/e/_c36Fi71o' },
  'breu-daddario-natural': { mercado_livre: 'https://meli.la/1w29Nnx', aliexpress: 'https://s.click.aliexpress.com/e/_c2yPKHq2' },
  'breu-daddario-vr300-natural-dark-violino': { mercado_livre: 'https://meli.la/1uWk38h', aliexpress: 'https://s.click.aliexpress.com/e/_c35FbZE2' },
  'breu-estudante-nacional-violino-viola-cello': { mercado_livre: 'https://meli.la/2j2P3Dx', aliexpress: 'https://s.click.aliexpress.com/e/_c4WwhJT8' },
  'breu-grace': { mercado_livre: 'https://meli.la/1c1CARj', aliexpress: 'https://s.click.aliexpress.com/e/_c3fk0cqq' },
  'breu-guillaume': { mercado_livre: 'https://meli.la/2ksRVHJ', aliexpress: 'https://s.click.aliexpress.com/e/_c4kwdXyQ' },
  'breu-guillaume-violino-viola-cello': { mercado_livre: 'https://meli.la/1RACPoe', aliexpress: 'https://s.click.aliexpress.com/e/_c2xcepb8' },
  'breu-gustave-bernardel': { mercado_livre: 'https://meli.la/1bBmT9D', shopee: 'https://s.shopee.com.br/1gLAP1SINR', aliexpress: 'https://s.click.aliexpress.com/e/_c3GShvYA' },
  'breu-hidersine-12v-violino': { mercado_livre: 'https://meli.la/1GmK2V2', aliexpress: 'https://s.click.aliexpress.com/e/_c3ByHnI2' },
  'breu-hidersine-1v-violino': { mercado_livre: 'https://meli.la/1YnwAY4', aliexpress: 'https://s.click.aliexpress.com/e/_c3MzW2no' },
  'breu-hidersine-3v-violino': { mercado_livre: 'https://meli.la/11estMs', aliexpress: 'https://s.click.aliexpress.com/e/_c4rGGWhU' },
  'breu-hidersine-6v-cello-violoncelo': { mercado_livre: 'https://meli.la/1DhVsPv', aliexpress: 'https://s.click.aliexpress.com/e/_c3p8UHPc' },
  'breu-hidersine-reserve-21-violino': { mercado_livre: 'https://meli.la/33NhLTx', aliexpress: 'https://s.click.aliexpress.com/e/_c4UnTjUQ' },
  'breu-hill-dark': { mercado_livre: 'https://meli.la/2NFyaeE', shopee: 'https://s.shopee.com.br/5Av2ZVEEyf', aliexpress: 'https://s.click.aliexpress.com/e/_c344wizM' },
  'breu-hill-light': { mercado_livre: 'https://meli.la/2oeNqvW', shopee: 'https://s.shopee.com.br/50bcNCEsJc', aliexpress: 'https://s.click.aliexpress.com/e/_c3WovW6O' },
  'breu-jade-l-opera-arco': { mercado_livre: 'https://meli.la/2VTvBLJ', aliexpress: 'https://s.click.aliexpress.com/e/_c4TxrCt4' },
  'breu-kaplan-premium-black': { mercado_livre: 'https://meli.la/11guCb3', aliexpress: 'https://s.click.aliexpress.com/e/_c3ijCnIK' },
  'breu-kolstein-all-weather-contrabaixo': { mercado_livre: 'https://meli.la/1oSiFRo', shopee: 'https://s.shopee.com.br/40j5BMw8s6', aliexpress: 'https://s.click.aliexpress.com/e/_c3MJ0ZCq' },
  'breu-kolstein-all-weather-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3MJ0ZCq' },
  'breu-kolstein-pops-contrabaixo': { mercado_livre: 'https://meli.la/1SKbu4o', shopee: 'https://s.shopee.com.br/115TcZpSDB', aliexpress: 'https://s.click.aliexpress.com/e/_c3buKSNy' },
  'breu-kolstein-ultra-contrabaixo': { mercado_livre: 'https://meli.la/2JpAiA6', shopee: 'https://s.shopee.com.br/2qX7nDN7iB', aliexpress: 'https://s.click.aliexpress.com/e/_c3Pn7hia' },
  'breu-kolstein-ultra-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3Pn7hia' },
  'breu-kolstein-violino-viola': { mercado_livre: 'https://meli.la/2qARiZu', aliexpress: 'https://s.click.aliexpress.com/e/_c4r3cIeO' },
  'breu-larsen-cello-violino': { mercado_livre: 'https://meli.la/2gt6bCY', aliexpress: 'https://s.click.aliexpress.com/e/_c4SljGvc' },
  'breu-leatherwood-bespoke': { mercado_livre: 'https://meli.la/2V83d45', aliexpress: 'https://s.click.aliexpress.com/e/_c3hF6VPc' },
  'breu-liebenzeller-gold-i': { mercado_livre: 'https://meli.la/19FR3G1', shopee: 'https://s.shopee.com.br/A00IKMVqWW', aliexpress: 'https://s.click.aliexpress.com/e/_c3yM8ano' },
  'breu-liebenzeller-silver': { mercado_livre: 'https://meli.la/2n2sSDQ', aliexpress: 'https://s.click.aliexpress.com/e/_c4eRRRz0' },
  'breu-magic-rosin-3g-violino': { mercado_livre: 'https://meli.la/2Qvup9w', aliexpress: 'https://s.click.aliexpress.com/e/_c4pwgQie' },
  'breu-magic-rosin-ultra-violino': { mercado_livre: 'https://meli.la/1dcDLr7', aliexpress: 'https://s.click.aliexpress.com/e/_c4CHUALY' },
  'breu-mauro-calixto': { mercado_livre: 'https://meli.la/2sBZfGr', shopee: 'https://s.shopee.com.br/4LLvZyusC8', aliexpress: 'https://s.click.aliexpress.com/e/_c43g59om' },
  'breu-melos-bass-contrabaixo-acustico-3-4': { mercado_livre: 'https://meli.la/1eAwAFg', aliexpress: 'https://s.click.aliexpress.com/e/_c3QjTCro' },
  'breu-melos-cello': { mercado_livre: 'https://meli.la/2Lt6nik', shopee: 'https://s.shopee.com.br/2gDhauNl38', aliexpress: 'https://s.click.aliexpress.com/e/_c3NirlPM' },
  'breu-melos-dark-violin': { mercado_livre: 'https://meli.la/1g4PCTT', shopee: 'https://s.shopee.com.br/AKd8iyUZqc', aliexpress: 'https://s.click.aliexpress.com/e/_c4MH1zW6' },
  'breu-melos-light-violin': { mercado_livre: 'https://meli.la/2rzMTXw', shopee: 'https://s.shopee.com.br/AAJiWfVDBZ', aliexpress: 'https://s.click.aliexpress.com/e/_c3wOlMSI' },
  'breu-melos-viola': { mercado_livre: 'https://meli.la/1CyXS7F', shopee: 'https://s.shopee.com.br/3B9yBpLr2D', aliexpress: 'https://s.click.aliexpress.com/e/_c35LyXUq' },
  'breu-millant-deroux': { mercado_livre: 'https://meli.la/1nLMmrM', aliexpress: 'https://s.click.aliexpress.com/e/_c3zXhVUe' },
  'breu-nyman-harto-contrabaixo': { mercado_livre: 'https://meli.la/2oTWwTi', shopee: 'https://s.shopee.com.br/8fUujxQQgx', aliexpress: 'https://s.click.aliexpress.com/e/_c4OG80fs' },
  'breu-nyman-harto-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4OG80fs' },
  'breu-orquezz-profissional-violino': { mercado_livre: 'https://meli.la/2bpGopa', aliexpress: 'https://s.click.aliexpress.com/e/_c2v7TVeK' },
  'breu-paganini-claro': { mercado_livre: 'https://meli.la/11UPwbB', aliexpress: 'https://s.click.aliexpress.com/e/_c4aGdUKW' },
  'breu-paganini-escuro': { mercado_livre: 'https://meli.la/2TWEySR', aliexpress: 'https://s.click.aliexpress.com/e/_c32yRu5M' },
  'breu-paganini-violino-viola-cello': { mercado_livre: 'https://meli.la/1qbHdVM', aliexpress: 'https://s.click.aliexpress.com/e/_c3IknUae' },
  'breu-petz-vienna-no-3-violino': { mercado_livre: 'https://meli.la/1nySkwc', aliexpress: 'https://s.click.aliexpress.com/e/_c3Yi1HyW' },
  'breu-pirastro-cellisto': { mercado_livre: 'https://meli.la/2sE1nwV', shopee: 'https://s.shopee.com.br/1qeabKRf2S', aliexpress: 'https://s.click.aliexpress.com/e/_c2RLNjnc' },
  'breu-pirastro-cello-violoncelo': { mercado_livre: 'https://meli.la/1kxrp8Z', aliexpress: 'https://s.click.aliexpress.com/e/_c4ESSUs6' },
  'breu-pirastro-eudoxa': { mercado_livre: 'https://meli.la/1N1VmMB', shopee: 'https://s.shopee.com.br/2LarCFPl1V', aliexpress: 'https://s.click.aliexpress.com/e/_c3jXJFCW' },
  'breu-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/21Fvb9Q', aliexpress: 'https://s.click.aliexpress.com/e/_c4BsyLrM' },
  'breu-pirastro-goldflex': { mercado_livre: 'https://meli.la/2uuH3Ei', shopee: 'https://s.shopee.com.br/20y0nWpqxE', aliexpress: 'https://s.click.aliexpress.com/e/_c3QSYDxk' },
  'breu-pirastro-obligato-violino': { mercado_livre: 'https://meli.la/23TrAnP', shopee: 'https://s.shopee.com.br/2BHQzwQOMU', aliexpress: 'https://s.click.aliexpress.com/e/_c45N3Tlo' },
  'breu-pirastro-oliv-evah': { mercado_livre: 'https://meli.la/1tsXjRx', shopee: 'https://s.shopee.com.br/gSdDAbFYx', aliexpress: 'https://s.click.aliexpress.com/e/_c3F8zFSw' },
  'breu-pirastro-perpetual': { mercado_livre: 'https://meli.la/26D1C9f', aliexpress: 'https://s.click.aliexpress.com/e/_c3FRFIAW' },
  'breu-pirastro-piranito': { mercado_livre: 'https://meli.la/2AZD4sT', aliexpress: 'https://s.click.aliexpress.com/e/_c3zrWgfs' },
  'breu-pirastro-schwarz': { mercado_livre: 'https://meli.la/2Bco8Zn', shopee: 'https://s.shopee.com.br/qm3PTacDy', aliexpress: 'https://s.click.aliexpress.com/e/_c3qXAEr0' },
  'breu-pirastro-tonica': { mercado_livre: 'https://meli.la/2usdjxB', shopee: 'https://s.shopee.com.br/20y0ndR1hT', aliexpress: 'https://s.click.aliexpress.com/e/_c31SPDke' },
  'breu-pops-contrabaixo': { mercado_livre: 'https://meli.la/2YrE36j', shopee: 'https://s.shopee.com.br/4VfLmHuErB', aliexpress: 'https://s.click.aliexpress.com/e/_c41TGciQ' },
  'breu-pops-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c41TGciQ' },
  'breu-rio-claro': { mercado_livre: 'https://meli.la/1RD1osi', aliexpress: 'https://s.click.aliexpress.com/e/_c4SAn670' },
  'breu-salchow-dark-violino': { mercado_livre: 'https://meli.la/2i32y4i', aliexpress: 'https://s.click.aliexpress.com/e/_c4beQSG6' },
  'breu-salchow-light-violino': { mercado_livre: 'https://meli.la/31eZ5Ku', aliexpress: 'https://s.click.aliexpress.com/e/_c3MLG1SE' },
  'breu-sherman-violino': { mercado_livre: 'https://meli.la/2NFazFf', aliexpress: 'https://s.click.aliexpress.com/e/_c4lRf1Zo' },
  'breu-sieg': { mercado_livre: 'https://meli.la/16yrune', aliexpress: 'https://s.click.aliexpress.com/e/_c3QYbjVg' },
  'breu-super-sensitive-clarity-hipoalergenico-violino': { mercado_livre: 'https://meli.la/2iRvNgD', aliexpress: 'https://s.click.aliexpress.com/e/_c38NoBQ6' },
  'breu-super-sensitive-light-violino': { mercado_livre: 'https://meli.la/1XX3csY', aliexpress: 'https://s.click.aliexpress.com/e/_c3zkBNzu' },
  'breu-thomastik-artist': { mercado_livre: 'https://meli.la/11poAav', aliexpress: 'https://s.click.aliexpress.com/e/_c3JrRejo' },
  'breu-thomastik-dominant': { mercado_livre: 'https://meli.la/2soaQmi', shopee: 'https://s.shopee.com.br/8Ks4LIcBuA', aliexpress: 'https://s.click.aliexpress.com/e/_c4NmOsQW' },
  'breu-thomastik-peter-infeld': { mercado_livre: 'https://meli.la/1u7fvNW', shopee: 'https://s.shopee.com.br/8VBUXbbYZD', aliexpress: 'https://s.click.aliexpress.com/e/_c4sw00NG' },
  'breu-thomastik-two-step-booster': { mercado_livre: 'https://meli.la/2WLGudN', shopee: 'https://s.shopee.com.br/115Tdfalw9', aliexpress: 'https://s.click.aliexpress.com/e/_c3lzAYUa' },
  'breu-thomastik-vision-violino': { mercado_livre: 'https://meli.la/11iYDoy', aliexpress: 'https://s.click.aliexpress.com/e/_c2v5uuOe' },
  'breu-virtus': { mercado_livre: 'https://meli.la/2pBSu3z', aliexpress: 'https://s.click.aliexpress.com/e/_c4U5hGzy' },
  'capa-bag-simples-contrabaixo-acustico-3-4': { mercado_livre: 'https://meli.la/1QkLEGY', shopee: 'https://s.shopee.com.br/A00IObzvmH', aliexpress: 'https://s.click.aliexpress.com/e/_c3eoZJ26' },
  'capa-bag-simples-nylon-violino-4-4': { mercado_livre: 'https://meli.la/2NEgsFj', shopee: 'https://s.shopee.com.br/5Av2dg6H6O', aliexpress: 'https://s.click.aliexpress.com/e/_c4WrVRiw' },
  'captador-fishman-v200-violino': { mercado_livre: 'https://meli.la/2hp6tVr', shopee: 'https://s.shopee.com.br/1W1kDWvTOd', aliexpress: 'https://s.click.aliexpress.com/e/_c2wGX2c2' },
  'captador-kna-vv2-violino': { mercado_livre: 'https://meli.la/2vMUS7q', shopee: 'https://s.shopee.com.br/20y0oRtZNm', aliexpress: 'https://s.click.aliexpress.com/e/_c3runtqw' },
  'captador-lr-baggs-violin-pickup': { mercado_livre: 'https://meli.la/19WFwiy', shopee: 'https://s.shopee.com.br/2LarD3sIho', aliexpress: 'https://s.click.aliexpress.com/e/_c3cyi9sW' },
  'captador-realist-copperhead': { mercado_livre: 'https://meli.la/1ZU8Jmy', shopee: 'https://s.shopee.com.br/2VuHPMrfMr', aliexpress: 'https://s.click.aliexpress.com/e/_c3mDmcyS' },
  'captador-realist-fishman-full-circle-contrabaixo': { mercado_livre: 'https://meli.la/2SxvhgB', shopee: 'https://s.shopee.com.br/qm3QGq5YA', aliexpress: 'https://s.click.aliexpress.com/e/_c2QyrUVk' },
  'case-rigido-contrabaixo-acustico-rodas': { mercado_livre: 'https://meli.la/1ZqZW3L', shopee: 'https://s.shopee.com.br/907l9GPjY3', aliexpress: 'https://s.click.aliexpress.com/e/_c3JyXdX8' },
  'case-rigido-fibra-de-vidro-contrabaixo-acustico': { mercado_livre: 'https://meli.la/19qMyfR', shopee: 'https://s.shopee.com.br/A00IL4mmyQ', aliexpress: 'https://s.click.aliexpress.com/e/_c4nBPXOS' },
  'case-rigido-fibra-de-vidro-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4nBPXOS' },
  'cavalete-aubert': { mercado_livre: 'https://meli.la/1cjGPr6', aliexpress: 'https://s.click.aliexpress.com/e/_c399fqQe' },
  'cavalete-aubert-de-luxe-violino': { mercado_livre: 'https://meli.la/1TjTW9T', shopee: 'https://s.shopee.com.br/1qeabpSgK9', aliexpress: 'https://s.click.aliexpress.com/e/_c3TQdx0q' },
  'cavalete-aubert-luxe-violino': { mercado_livre: 'https://meli.la/17ERnhK', shopee: 'https://s.shopee.com.br/1gLAPWTJf6', aliexpress: 'https://s.click.aliexpress.com/e/_c3A9RURg' },
  'cavalete-aubert-mirecourt': { mercado_livre: 'https://meli.la/1k8XdMM', aliexpress: 'https://s.click.aliexpress.com/e/_c2RyXiWI' },
  'cavalete-aubert-mirecourt-contrabaixo': { mercado_livre: 'https://meli.la/1ZTRUGd', shopee: 'https://s.shopee.com.br/80FDxCQXA9', aliexpress: 'https://s.click.aliexpress.com/e/_c4MS0w6W' },
  'cavalete-aubert-mirecourt-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4MS0w6W' },
  'cavalete-aubert-mirecourt-deluxe': { mercado_livre: 'https://meli.la/1aMWNBK', aliexpress: 'https://s.click.aliexpress.com/e/_c4XNpvPk' },
  'cavalete-aubert-mirecourt-luxe': { mercado_livre: 'https://meli.la/21cdtum', aliexpress: 'https://s.click.aliexpress.com/e/_c4pO21N0' },
  'cavalete-aubert-mirecourt-violino': { mercado_livre: 'https://meli.la/279X5hs', shopee: 'https://s.shopee.com.br/7Ag6xCW8jg', aliexpress: 'https://s.click.aliexpress.com/e/_c3jKKkDk' },
  'cavalete-aubert-numero-7-violino': { mercado_livre: 'https://meli.la/31wokdf', shopee: 'https://s.shopee.com.br/qm3PzWULv', aliexpress: 'https://s.click.aliexpress.com/e/_c4Mtb02e' },
  'cavalete-barsa-1-estrela': { mercado_livre: 'https://meli.la/2EMgcMK', aliexpress: 'https://s.click.aliexpress.com/e/_c3riDgoa' },
  'cavalete-barsa-2-estrelas': { mercado_livre: 'https://meli.la/2VkpvKT', aliexpress: 'https://s.click.aliexpress.com/e/_c3Ki46Rg' },
  'cavalete-barsa-3-estrelas': { mercado_livre: 'https://meli.la/25VDxKU', aliexpress: 'https://s.click.aliexpress.com/e/_c3iFkZvs' },
  'cavalete-barsa-bosnia-deluxe-violino': { mercado_livre: 'https://meli.la/2itqzS9', shopee: 'https://s.shopee.com.br/5frJEb4N5R', aliexpress: 'https://s.click.aliexpress.com/e/_c3vjVvD0' },
  'cavalete-barsa-bosnia-viola': { mercado_livre: 'https://meli.la/16d2HZZ', shopee: 'https://s.shopee.com.br/5VXt2I50QQ', aliexpress: 'https://s.click.aliexpress.com/e/_c3Q5FExg' },
  'cavalete-barsa-bosnia-violino-1-estrela': { mercado_livre: 'https://meli.la/1df1LL4', shopee: 'https://s.shopee.com.br/5qAjQu3jkS', aliexpress: 'https://s.click.aliexpress.com/e/_c4pQEid8' },
  'cavalete-barsa-bosnia-violoncelo': { mercado_livre: 'https://meli.la/1pv2vrT', shopee: 'https://s.shopee.com.br/5LESpz5dlP', aliexpress: 'https://s.click.aliexpress.com/e/_c2ILDZqw' },
  'cavalete-barsa-deluxe': { mercado_livre: 'https://meli.la/2y6FYCk', aliexpress: 'https://s.click.aliexpress.com/e/_c4Muvgu2' },
  'cavalete-barsa-super-deluxe': { mercado_livre: 'https://meli.la/1xEr2BQ', aliexpress: 'https://s.click.aliexpress.com/e/_c4qE7CUw' },
  'cavalete-bausch-violino': { mercado_livre: 'https://meli.la/1ZgwKzY', shopee: 'https://s.shopee.com.br/3qPezWtzzn', aliexpress: 'https://s.click.aliexpress.com/e/_c4eAqJye' },
  'cavalete-despiau-1-tree': { mercado_livre: 'https://meli.la/2HyS9aM', shopee: 'https://s.shopee.com.br/5frJAt4Xcj', aliexpress: 'https://s.click.aliexpress.com/e/_c3btqXWE' },
  'cavalete-despiau-2-trees': { mercado_livre: 'https://meli.la/1m1qwfA', shopee: 'https://s.shopee.com.br/5VXsya5Axi', aliexpress: 'https://s.click.aliexpress.com/e/_c4dTp4Xo' },
  'cavalete-despiau-3-trees': { mercado_livre: 'https://meli.la/2gEpfrV', shopee: 'https://s.shopee.com.br/5LESmH5oIh', aliexpress: 'https://s.click.aliexpress.com/e/_c3yGMhrU' },
  'cavalete-despiau-classe-a-3-arvores': { mercado_livre: 'https://meli.la/1VqFGX5', aliexpress: 'https://s.click.aliexpress.com/e/_c39XZ9Jk' },
  'cavalete-despiau-classe-b-2-arvores': { mercado_livre: 'https://meli.la/11RBi36', aliexpress: 'https://s.click.aliexpress.com/e/_c344QRCO' },
  'cavalete-despiau-classe-c-1-arvore': { mercado_livre: 'https://meli.la/12yJEof', aliexpress: 'https://s.click.aliexpress.com/e/_c2JfgHn4' },
  'cavalete-despiau-classe-d-sem-arvore': { mercado_livre: 'https://meli.la/2rT6LWD', aliexpress: 'https://s.click.aliexpress.com/e/_c3uSK87g' },
  'cavalete-despiau-contrabaixo': { mercado_livre: 'https://meli.la/33KNki5', shopee: 'https://s.shopee.com.br/AKd8jUHeQZ', aliexpress: 'https://s.click.aliexpress.com/e/_c4oOa3LG' },
  'cavalete-despiau-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4oOa3LG' },
  'cavalete-despiau-ecolier': { mercado_livre: 'https://meli.la/1hCdVXu', aliexpress: 'https://s.click.aliexpress.com/e/_c3F1ScwO' },
  'cavalete-despiau-superieur': { mercado_livre: 'https://meli.la/13a4CHd', shopee: 'https://s.shopee.com.br/7pvnkrwIEC', aliexpress: 'https://s.click.aliexpress.com/e/_c399dt1g' },
  'cavalete-milo-stamm-premium': { mercado_livre: 'https://meli.la/2TC4eie', aliexpress: 'https://s.click.aliexpress.com/e/_c3m4BWKA' },
  'cavalete-milo-stamm-royal': { mercado_livre: 'https://meli.la/1MVA9s4', shopee: 'https://s.shopee.com.br/3g6EnDudKk', aliexpress: 'https://s.click.aliexpress.com/e/_c41dMBt0' },
  'cavalete-milo-stamm-standard': { mercado_livre: 'https://meli.la/1a1DgN7', shopee: 'https://s.shopee.com.br/3VmoauvGfh', aliexpress: 'https://s.click.aliexpress.com/e/_c4MTIHVo' },
  'cavalete-regulavel-contrabaixo-acustico': { mercado_livre: 'https://meli.la/2aYHhzT', shopee: 'https://s.shopee.com.br/gSdDxqit9', aliexpress: 'https://s.click.aliexpress.com/e/_c3JgLjtu' },
  'cavalete-regulavel-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3JgLjtu' },
  'cavalete-teller-1-star-violino': { mercado_livre: 'https://meli.la/1xwkU9P', shopee: 'https://s.shopee.com.br/7fcNYYwvZB', aliexpress: 'https://s.click.aliexpress.com/e/_c4XOXGtG' },
  'cavalete-teller-3-star-violino': { mercado_livre: 'https://meli.la/2ZdELmE', shopee: 'https://s.shopee.com.br/1qeabr1c3L', aliexpress: 'https://s.click.aliexpress.com/e/_c3K0bh7c' },
  'cavalete-teller-4-star-violino': { mercado_livre: 'https://meli.la/2CU563K', shopee: 'https://s.shopee.com.br/3LTOObvu0e', aliexpress: 'https://s.click.aliexpress.com/e/_c3wHmcdG' },
  'cavalete-teller-bausch-1-estrela': { mercado_livre: 'https://meli.la/349iH4g', aliexpress: 'https://s.click.aliexpress.com/e/_c3b35kY2' },
  'cavalete-teller-contrabaixo': { mercado_livre: 'https://meli.la/2wK5WjN', shopee: 'https://s.shopee.com.br/8AYe9VPtpA', aliexpress: 'https://s.click.aliexpress.com/e/_c4nVxhbc' },
  'cavalete-teller-contrabaixo-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4nVxhbc' },
  'cavalete-teller-germany-2-estrelas': { mercado_livre: 'https://meli.la/1zsdQQT', aliexpress: 'https://s.click.aliexpress.com/e/_c4K08fHY' },
  'cavalete-teller-germany-3-estrelas': { mercado_livre: 'https://meli.la/2p1sgFi', aliexpress: 'https://s.click.aliexpress.com/e/_c3joITVY' },
  'cello-alice-a803': { mercado_livre: 'https://meli.la/2i8BZfb', aliexpress: 'https://s.click.aliexpress.com/e/_c4VLNA6m' },
  'cello-alice-a806': { mercado_livre: 'https://meli.la/1fDMDz1', aliexpress: 'https://s.click.aliexpress.com/e/_c3AD1QPs' },
  'cello-corelli-crystal': { mercado_livre: 'https://meli.la/1Z7qYBn', aliexpress: 'https://s.click.aliexpress.com/e/_c31rcaTY' },
  'cello-daddario-pro-arte': { mercado_livre: 'https://meli.la/19q9zPm', aliexpress: 'https://s.click.aliexpress.com/e/_c3CHcETC' },
  'cello-dominante-orchestral': { mercado_livre: 'https://meli.la/1QsEotE', aliexpress: 'https://s.click.aliexpress.com/e/_c36E0yfY' },
  'cello-jargar-evoke': { mercado_livre: 'https://meli.la/2wRgE9M', aliexpress: 'https://s.click.aliexpress.com/e/_c3vc2z3y' },
  'cello-jargar-young-talent': { mercado_livre: 'https://meli.la/1JkVsBF', aliexpress: 'https://s.click.aliexpress.com/e/_c3mQfalc' },
  'cello-larsen-aurora': { mercado_livre: 'https://meli.la/1cUDq27', aliexpress: 'https://s.click.aliexpress.com/e/_c3QFXSKm' },
  'cello-larsen-crown': { mercado_livre: 'https://meli.la/1t2JrBv', aliexpress: 'https://s.click.aliexpress.com/e/_c4Fes1mi' },
  'cello-larsen-il-cannone': { mercado_livre: 'https://meli.la/1qmPWtm', aliexpress: 'https://s.click.aliexpress.com/e/_c4WlMXye' },
  'cello-mauro-calixto': { mercado_livre: 'https://meli.la/11g38r3', aliexpress: 'https://s.click.aliexpress.com/e/_c3UbWDea' },
  'cello-orquezz-semi-pro': { mercado_livre: 'https://meli.la/1KDfjaV', aliexpress: 'https://s.click.aliexpress.com/e/_c3vzD17c' },
  'cello-paganini-aco': { mercado_livre: 'https://meli.la/1FXsMx8', aliexpress: 'https://s.click.aliexpress.com/e/_c4O7EulG' },
  'cello-paganini-perlon': { mercado_livre: 'https://meli.la/2uzEjwx', aliexpress: 'https://s.click.aliexpress.com/e/_c2v1RySI' },
  'cello-pirastro-chromcor': { mercado_livre: 'https://meli.la/2M3bMae', aliexpress: 'https://s.click.aliexpress.com/e/_c4eJu0PY' },
  'cello-pirastro-flexocor-deluxe': { mercado_livre: 'https://meli.la/2Pze9vp', aliexpress: 'https://s.click.aliexpress.com/e/_c45RD0bs' },
  'cello-pirastro-piranito': { mercado_livre: 'https://meli.la/1ta2P4z', aliexpress: 'https://s.click.aliexpress.com/e/_c3szn5UI' },
  'cello-strinberg-cl-40': { mercado_livre: 'https://meli.la/1XnEDDt', aliexpress: 'https://s.click.aliexpress.com/e/_c3bc383C' },
  'cello-super-sensitive-red-label': { mercado_livre: 'https://meli.la/2PKK6YF', aliexpress: 'https://s.click.aliexpress.com/e/_c3LJQU8a' },
  'cello-thomastik-alphayue': { mercado_livre: 'https://meli.la/2gKx8Lv', aliexpress: 'https://s.click.aliexpress.com/e/_c3NFHAWe' },
  'cello-thomastik-belcanto': { mercado_livre: 'https://meli.la/1Re2rXr', aliexpress: 'https://s.click.aliexpress.com/e/_c4oJiwxC' },
  'cello-thomastik-spirit': { mercado_livre: 'https://meli.la/27WThMe', aliexpress: 'https://s.click.aliexpress.com/e/_c38piRsm' },
  'cello-thomastik-superflexible': { mercado_livre: 'https://meli.la/2vs8xjv', aliexpress: 'https://s.click.aliexpress.com/e/_c3lzc7B8' },
  'cello-warchal-amber': { mercado_livre: 'https://meli.la/1odMPsr', aliexpress: 'https://s.click.aliexpress.com/e/_c4LiTvf8' },
  'contrabaixo-acustico-3-4-barroco-setup-historico': { mercado_livre: 'https://meli.la/1EeWuPh', aliexpress: 'https://s.click.aliexpress.com/e/_c4SA3IGS' },
  'contrabaixo-acustico-3-4-eletroacustico-hibrido-profissional': { mercado_livre: 'https://meli.la/2pTCj6R', aliexpress: 'https://s.click.aliexpress.com/e/_c4NQV6US' },
  'contrabaixo-acustico-3-4-iniciante-estudante': { mercado_livre: 'https://meli.la/2M1hjGY', aliexpress: 'https://s.click.aliexpress.com/e/_c4BU1wpy' },
  'contrabaixo-acustico-3-4-intermediario-madeira-envelhecida': { mercado_livre: 'https://meli.la/2apo6X9', aliexpress: 'https://s.click.aliexpress.com/e/_c4SFBRdg' },
  'contrabaixo-acustico-3-4-luthier-artesanal-brasileiro': { mercado_livre: 'https://meli.la/2Z7X6DG', aliexpress: 'https://s.click.aliexpress.com/e/_c4MXtbEw' },
  'contrabaixo-acustico-3-4-madeira-macica-estudante': { mercado_livre: 'https://meli.la/2BvyNyW', aliexpress: 'https://s.click.aliexpress.com/e/_c3YeW9K6' },
  'contrabaixo-acustico-3-4-master-europeu-luthier': { mercado_livre: 'https://meli.la/2FV9A68', aliexpress: 'https://s.click.aliexpress.com/e/_c33Wp0GE' },
  'contrabaixo-acustico-3-4-profissional-verniz-a-oleo': { mercado_livre: 'https://meli.la/1Vh9MVn', aliexpress: 'https://s.click.aliexpress.com/e/_c2JOoBPy' },
  'corda-contrabaixo-daddario-helicore-hybrid': { mercado_livre: 'https://meli.la/1NGCc94', shopee: 'https://s.shopee.com.br/20y0nzvjmc', aliexpress: 'https://s.click.aliexpress.com/e/_c39xqApU' },
  'corda-contrabaixo-daddario-helicore-hybrid-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c39xqApU' },
  'corda-contrabaixo-daddario-helicore-orchestral': { mercado_livre: 'https://meli.la/18oPJ8k', shopee: 'https://s.shopee.com.br/2VuHOutplh', aliexpress: 'https://s.click.aliexpress.com/e/_c3A95XTM' },
  'corda-contrabaixo-daddario-helicore-orchestral-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3A95XTM' },
  'corda-contrabaixo-daddario-prelude': { mercado_livre: 'https://meli.la/2rXbPu5', shopee: 'https://s.shopee.com.br/2BHR0Iv6Rf', aliexpress: 'https://s.click.aliexpress.com/e/_c3h90S5k' },
  'corda-contrabaixo-daddario-prelude-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3h90S5k' },
  'corda-contrabaixo-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/2UvGHJi', shopee: 'https://s.shopee.com.br/9ARBL9iTCe', aliexpress: 'https://s.click.aliexpress.com/e/_c4dgI7uA' },
  'corda-contrabaixo-pirastro-evah-pirazzi-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4dgI7uA' },
  'corda-contrabaixo-pirastro-evah-pirazzi-slap': { mercado_livre: 'https://meli.la/2HNX8fc', shopee: 'https://s.shopee.com.br/907l8qj6Xd', aliexpress: 'https://s.click.aliexpress.com/e/_c4o7X694' },
  'corda-contrabaixo-pirastro-evah-pirazzi-slap-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4o7X694' },
  'corda-contrabaixo-pirastro-flexocor-deluxe': { mercado_livre: 'https://meli.la/1rjP1KA', shopee: 'https://s.shopee.com.br/8AYe9JmHEQ', aliexpress: 'https://s.click.aliexpress.com/e/_c3eMgxrM' },
  'corda-contrabaixo-pirastro-flexocor-deluxe-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3eMgxrM' },
  'corda-contrabaixo-pirastro-obligato': { mercado_livre: 'https://meli.la/2b3zpU4', shopee: 'https://s.shopee.com.br/8AYe9KYGGl', aliexpress: 'https://s.click.aliexpress.com/e/_c3yYp1Dg' },
  'corda-contrabaixo-pirastro-obligato-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3yYp1Dg' },
  'corda-contrabaixo-pirastro-original-flexocor': { mercado_livre: 'https://meli.la/2tu5ogk', shopee: 'https://s.shopee.com.br/2LarCbuT6e', aliexpress: 'https://s.click.aliexpress.com/e/_c3csRe4S' },
  'corda-contrabaixo-pirastro-original-flexocor-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3csRe4S' },
  'corda-contrabaixo-pirastro-perpetual': { mercado_livre: 'https://meli.la/34oyzkd', shopee: 'https://s.shopee.com.br/80FDx0muZP', aliexpress: 'https://s.click.aliexpress.com/e/_c4cB4yRs' },
  'corda-contrabaixo-pirastro-perpetual-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4cB4yRs' },
  'corda-contrabaixo-thomastik-belcanto': { mercado_livre: 'https://meli.la/28QAKZj', shopee: 'https://s.shopee.com.br/qm3PpRnUu', aliexpress: 'https://s.click.aliexpress.com/e/_c3Km1bx8' },
  'corda-contrabaixo-thomastik-belcanto-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3Km1bx8' },
  'corda-contrabaixo-thomastik-dominant': { mercado_livre: 'https://meli.la/1D7Bmbn', shopee: 'https://s.shopee.com.br/gSdDWSQpt', aliexpress: 'https://s.click.aliexpress.com/e/_c4LWsZ1u' },
  'corda-contrabaixo-thomastik-dominant-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4LWsZ1u' },
  'corda-contrabaixo-thomastik-spirocore-mittel': { mercado_livre: 'https://meli.la/236RLwt', shopee: 'https://s.shopee.com.br/1gLAPMOco3', aliexpress: 'https://s.click.aliexpress.com/e/_c3nth0eQ' },
  'corda-contrabaixo-thomastik-spirocore-mittel-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c3nth0eQ' },
  'corda-contrabaixo-thomastik-spirocore-weich': { mercado_livre: 'https://meli.la/2ABwrCi', shopee: 'https://s.shopee.com.br/1qeabfNzT4', aliexpress: 'https://s.click.aliexpress.com/e/_c4eSHVkW' },
  'corda-contrabaixo-thomastik-spirocore-weich-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4eSHVkW' },
  'corda-contrabaixo-thomastik-superflexible': { mercado_livre: 'https://meli.la/1gnP1zS', shopee: 'https://s.shopee.com.br/8Ks4LcldtR', aliexpress: 'https://s.click.aliexpress.com/e/_c4W1DYqO' },
  'corda-contrabaixo-thomastik-superflexible-contrabaixo-acustico-3-4': { aliexpress: 'https://s.click.aliexpress.com/e/_c4W1DYqO' },
  'corda-viola-alice-a803': { mercado_livre: 'https://meli.la/2QQ2ca3', aliexpress: 'https://s.click.aliexpress.com/e/_c3ZLhON4' },
  'corda-viola-alice-a806': { mercado_livre: 'https://meli.la/1naMXzR', aliexpress: 'https://s.click.aliexpress.com/e/_c3b6xTOS' },
  'corda-viola-corelli-crystal': { mercado_livre: 'https://meli.la/1YJqkcN', aliexpress: 'https://s.click.aliexpress.com/e/_c4EGJZIK' },
  'corda-viola-daddario-ascente': { mercado_livre: 'https://meli.la/2hiXcUu', aliexpress: 'https://s.click.aliexpress.com/e/_c3IExHoO' },
  'corda-viola-daddario-helicore': { mercado_livre: 'https://meli.la/1n3eXLL', shopee: 'https://s.shopee.com.br/AAJiWv2gI3', aliexpress: 'https://s.click.aliexpress.com/e/_c3o6y8SA' },
  'corda-viola-daddario-kaplan': { mercado_livre: 'https://meli.la/2hTPfc6', shopee: 'https://s.shopee.com.br/20y0nvBMuJ', aliexpress: 'https://s.click.aliexpress.com/e/_c4lQNiJY' },
  'corda-viola-daddario-prelude': { mercado_livre: 'https://meli.la/1bQRvJs', shopee: 'https://s.shopee.com.br/1qeabcC0FI', aliexpress: 'https://s.click.aliexpress.com/e/_c3PgnRIS' },
  'corda-viola-daddario-pro-arte': { mercado_livre: 'https://meli.la/14JXdgJ', aliexpress: 'https://s.click.aliexpress.com/e/_c3AjLo6q' },
  'corda-viola-daddario-zyex': { mercado_livre: 'https://meli.la/1ePXguH', shopee: 'https://s.shopee.com.br/8Ks4LY9f0i', aliexpress: 'https://s.click.aliexpress.com/e/_c4nadxjy' },
  'corda-viola-dominante-orchestral': { mercado_livre: 'https://meli.la/2QV7hqZ', aliexpress: 'https://s.click.aliexpress.com/e/_c4NKbJvC' },
  'corda-viola-giannini-geava': { mercado_livre: 'https://meli.la/1nsra48', aliexpress: 'https://s.click.aliexpress.com/e/_c3VD2ag2' },
  'corda-viola-jargar-classic': { mercado_livre: 'https://meli.la/1VdqBbn', shopee: 'https://s.shopee.com.br/1gLAPJCdaH', aliexpress: 'https://s.click.aliexpress.com/e/_c4twGwYS' },
  'corda-viola-larsen-aurora': { mercado_livre: 'https://meli.la/2cXonvy', shopee: 'https://s.shopee.com.br/9KkbYz531j', aliexpress: 'https://s.click.aliexpress.com/e/_c3pr1wka' },
  'corda-viola-larsen-original': { mercado_livre: 'https://meli.la/1cXZtQD', shopee: 'https://s.shopee.com.br/A00IKc3Jd0', aliexpress: 'https://s.click.aliexpress.com/e/_c3vAknOw' },
  'corda-viola-larsen-virtuoso': { mercado_livre: 'https://meli.la/2cEHSQp', shopee: 'https://s.shopee.com.br/AUwYvX1Pc5', aliexpress: 'https://s.click.aliexpress.com/e/_c3LV97r4' },
  'corda-viola-mauro-calixto': { mercado_livre: 'https://meli.la/2RA96gw', aliexpress: 'https://s.click.aliexpress.com/e/_c4UHVvNC' },
  'corda-viola-nig': { mercado_livre: 'https://meli.la/31G8GMB', aliexpress: 'https://s.click.aliexpress.com/e/_c4X3C1Yq' },
  'corda-viola-orquezz-pro': { mercado_livre: 'https://meli.la/1D3kkGa', aliexpress: 'https://s.click.aliexpress.com/e/_c3iBiIXg' },
  'corda-viola-paganini-pe950-aco': { mercado_livre: 'https://meli.la/13itXAA', aliexpress: 'https://s.click.aliexpress.com/e/_c3zaTHMq' },
  'corda-viola-paganini-pe980-perlon': { mercado_livre: 'https://meli.la/26LKH7U', aliexpress: 'https://s.click.aliexpress.com/e/_c4rejt9Y' },
  'corda-viola-pirastro-chromcor': { mercado_livre: 'https://meli.la/1wgjJrP', aliexpress: 'https://s.click.aliexpress.com/e/_c2J5QlAa' },
  'corda-viola-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/2MDggaa', shopee: 'https://s.shopee.com.br/8VBUXnNlyo', aliexpress: 'https://s.click.aliexpress.com/e/_c4EY8tYW' },
  'corda-viola-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/2xp4WR5', shopee: 'https://s.shopee.com.br/8Ks4LUOPJn', aliexpress: 'https://s.click.aliexpress.com/e/_c4Tjzg0i' },
  'corda-viola-pirastro-obligato': { mercado_livre: 'https://meli.la/2zwrHLR', shopee: 'https://s.shopee.com.br/7VIxLxRa0e', aliexpress: 'https://s.click.aliexpress.com/e/_c4Dx4Gow' },
  'corda-viola-pirastro-perpetual': { mercado_livre: 'https://meli.la/2JDrNVw', shopee: 'https://s.shopee.com.br/1LiK0eJRvQ', aliexpress: 'https://s.click.aliexpress.com/e/_c3HVfzP8' },
  'corda-viola-pirastro-piranito': { mercado_livre: 'https://meli.la/1aJhbg7', aliexpress: 'https://s.click.aliexpress.com/e/_c3KRFu7u' },
  'corda-viola-pirastro-tonica': { mercado_livre: 'https://meli.la/1gZxVjk', shopee: 'https://s.shopee.com.br/7KzX9eSDLd', aliexpress: 'https://s.click.aliexpress.com/e/_c3cofkSW' },
  'corda-viola-pirastro-violino': { mercado_livre: 'https://meli.la/1FGzP6Z', shopee: 'https://s.shopee.com.br/7pvnkZQJKk', aliexpress: 'https://s.click.aliexpress.com/e/_c4Njerjc' },
  'corda-viola-strinberg': { mercado_livre: 'https://meli.la/2jbiu79', aliexpress: 'https://s.click.aliexpress.com/e/_c3kXlyWA' },
  'corda-viola-thomastik-alphayue': { mercado_livre: 'https://meli.la/15Tv4mo', aliexpress: 'https://s.click.aliexpress.com/e/_c4qZD2DM' },
  'corda-viola-thomastik-dominant': { mercado_livre: 'https://meli.la/1Cfb7Pk', shopee: 'https://s.shopee.com.br/1gLAPGIBFW', aliexpress: 'https://s.click.aliexpress.com/e/_c2yILMJo' },
  'corda-viola-thomastik-dynamo': { mercado_livre: 'https://meli.la/2o11Cb9', shopee: 'https://s.shopee.com.br/1qeabZHXuZ', aliexpress: 'https://s.click.aliexpress.com/e/_c3CLR6Zk' },
  'corda-viola-thomastik-peter-infeld': { mercado_livre: 'https://meli.la/1JZSWSV', shopee: 'https://s.shopee.com.br/8poKwQqthw', aliexpress: 'https://s.click.aliexpress.com/e/_c3gcaRUI' },
  'corda-viola-thomastik-rondo-gold': { mercado_livre: 'https://meli.la/2MJTNqv', shopee: 'https://s.shopee.com.br/1BOtpya8bA', aliexpress: 'https://s.click.aliexpress.com/e/_c4pT8lCe' },
  'corda-viola-thomastik-spirit': { mercado_livre: 'https://meli.la/2XW4e3e', aliexpress: 'https://s.click.aliexpress.com/e/_c4PgGhue' },
  'corda-viola-thomastik-spirocore': { mercado_livre: 'https://meli.la/1YSuHUE', shopee: 'https://s.shopee.com.br/AKd8jE22x2', aliexpress: 'https://s.click.aliexpress.com/e/_c3QkzN4I' },
  'corda-viola-thomastik-superflexible': { mercado_livre: 'https://meli.la/1wi5vkm', aliexpress: 'https://s.click.aliexpress.com/e/_c4FBAMDM' },
  'corda-viola-thomastik-vision': { mercado_livre: 'https://meli.la/1cYxdFs', shopee: 'https://s.shopee.com.br/1W1kCxIoaT', aliexpress: 'https://s.click.aliexpress.com/e/_c41Tuoya' },
  'corda-violino-6hveb-hill-e-b-med': { mercado_livre: 'https://meli.la/1ZGdRmj', shopee: 'https://s.shopee.com.br/8VBUYdpIjz', aliexpress: 'https://s.click.aliexpress.com/e/_c3VvwJ0O' },
  'corda-violino-6hvebf-hill-e-b-thick': { mercado_livre: 'https://meli.la/2G7xzXY', shopee: 'https://s.shopee.com.br/8fUukwofP2', aliexpress: 'https://s.click.aliexpress.com/e/_c3FVVj6K' },
  'corda-violino-6hvel-hill-e-l-med': { mercado_livre: 'https://meli.la/2QMaB3j', shopee: 'https://s.shopee.com.br/6q3GZalxgs', aliexpress: 'https://s.click.aliexpress.com/e/_c33qgZNg' },
  'corda-violino-6hvelf-hill-e-l-thick': { mercado_livre: 'https://meli.la/2RgodiV', shopee: 'https://s.shopee.com.br/6fjqNHmb1r', aliexpress: 'https://s.click.aliexpress.com/e/_c3wyhQtM' },
  'corda-violino-alice-a703': { mercado_livre: 'https://meli.la/1wKqW76', shopee: 'https://s.shopee.com.br/6VQQAynEMq', aliexpress: 'https://s.click.aliexpress.com/e/_c4Tub1oA' },
  'corda-violino-alice-a708': { mercado_livre: 'https://meli.la/2L1brWJ', shopee: 'https://s.shopee.com.br/6L6zyfnrhp', aliexpress: 'https://s.click.aliexpress.com/e/_c3yzwlge' },
  'corda-violino-alice-a747': { mercado_livre: 'https://meli.la/2WGJVod', shopee: 'https://s.shopee.com.br/6AnZmMoV2o', aliexpress: 'https://s.click.aliexpress.com/e/_c2QAuVVg' },
  'corda-violino-corelli-alliance': { mercado_livre: 'https://meli.la/2ygBpzy', shopee: 'https://s.shopee.com.br/AAJiXd2RBh', aliexpress: 'https://s.click.aliexpress.com/e/_c3x3g9TM' },
  'corda-violino-corelli-cantiga': { mercado_livre: 'https://meli.la/2uwv8qd', shopee: 'https://s.shopee.com.br/AKd8jw1nqk', aliexpress: 'https://s.click.aliexpress.com/e/_c4WJSOUE' },
  'corda-violino-corelli-crystal': { mercado_livre: 'https://meli.la/1SVkSQE', shopee: 'https://s.shopee.com.br/AUwYwF1AVn', aliexpress: 'https://s.click.aliexpress.com/e/_c3jPubwi' },
  'corda-violino-corelli-solea': { mercado_livre: 'https://meli.la/33ougch', shopee: 'https://s.shopee.com.br/9KkbY65bsa', aliexpress: 'https://s.click.aliexpress.com/e/_c4DQgj7U' },
  'corda-violino-d-addario-ascente': { mercado_livre: 'https://meli.la/1huevP1', shopee: 'https://s.shopee.com.br/30qY0YwACX', aliexpress: 'https://s.click.aliexpress.com/e/_c307g17y' },
  'corda-violino-d-addario-helicore': { mercado_livre: 'https://meli.la/2uYHoC4', shopee: 'https://s.shopee.com.br/9V41kP4yXd', aliexpress: 'https://s.click.aliexpress.com/e/_c4Cm18sa' },
  'corda-violino-d-addario-kaplan-amo': { mercado_livre: 'https://meli.la/1UtS222', shopee: 'https://s.shopee.com.br/60U9ZzDZ4t', aliexpress: 'https://s.click.aliexpress.com/e/_c2uGFaDy' },
  'corda-violino-d-addario-kaplan-vivo': { mercado_livre: 'https://meli.la/2SRtriM', shopee: 'https://s.shopee.com.br/5qAjNgECPs', aliexpress: 'https://s.click.aliexpress.com/e/_c3xn8yj0' },
  'corda-violino-d-addario-ns-electric': { mercado_livre: 'https://meli.la/1yh7t6f', shopee: 'https://s.shopee.com.br/2qX7oFwnXW', aliexpress: 'https://s.click.aliexpress.com/e/_c4CENxYe' },
  'corda-violino-d-addario-prelude': { mercado_livre: 'https://meli.la/2wmVHFb', shopee: 'https://s.shopee.com.br/5frJBNEpkr', aliexpress: 'https://s.click.aliexpress.com/e/_c4lIq3tg' },
  'corda-violino-d-addario-pro-arte': { mercado_livre: 'https://meli.la/1V7N4rN', shopee: 'https://s.shopee.com.br/2gDhbwxQsV', aliexpress: 'https://s.click.aliexpress.com/e/_c4shB2mq' },
  'corda-violino-daddario-helicore': { mercado_livre: 'https://meli.la/1rkNVRP', shopee: 'https://s.shopee.com.br/9pgs8VL6Li', aliexpress: 'https://s.click.aliexpress.com/e/_c4NkUuv8' },
  'corda-violino-daddario-prelude': { mercado_livre: 'https://meli.la/1Z7FY4T', shopee: 'https://s.shopee.com.br/9fNRwCLjgh', aliexpress: 'https://s.click.aliexpress.com/e/_c3djZ9Ei' },
  'corda-violino-di-pietro-studio-uno': { mercado_livre: 'https://meli.la/1ZDYZ7t', shopee: 'https://s.shopee.com.br/3qPf05szVk', aliexpress: 'https://s.click.aliexpress.com/e/_c4SoVIJs' },
  'corda-violino-dogal-b48-marchio-blu-blue-tag-special-alloy-violin': { mercado_livre: 'https://meli.la/1cJEMRY', shopee: 'https://s.shopee.com.br/3g6Enmtcqj', aliexpress: 'https://s.click.aliexpress.com/e/_c2zBMxmK' },
  'corda-violino-dogal-b488-marchio-blu-blue-tag-special-alloy-violin': { mercado_livre: 'https://meli.la/1drY3n8', shopee: 'https://s.shopee.com.br/2qX7oK3ugV', aliexpress: 'https://s.click.aliexpress.com/e/_c4OkFFPc' },
  'corda-violino-dogal-capriccio': { mercado_livre: 'https://meli.la/2JVhg1A', shopee: 'https://s.shopee.com.br/3g6Enr0jzg', aliexpress: 'https://s.click.aliexpress.com/e/_c4T7Ipaw' },
  'corda-violino-dogal-e170-electrosound-chrome-electric-violin-strings': { mercado_livre: 'https://meli.la/1vnQ1hX', shopee: 'https://s.shopee.com.br/3qPf0A06ej', aliexpress: 'https://s.click.aliexpress.com/e/_c3oAK7zs' },
  'corda-violino-dogal-e1705s-electrosound-5-string-electric-violin-strings': { mercado_livre: 'https://meli.la/2GL4ApQ', shopee: 'https://s.shopee.com.br/3LTOPF20fe', aliexpress: 'https://s.click.aliexpress.com/e/_c2zN9tEa' },
  'corda-violino-dogal-e1705smw-electrosound-5-string-electric-violin-strings': { mercado_livre: 'https://meli.la/1xft3Kd', shopee: 'https://s.shopee.com.br/3VmobY1NKh', aliexpress: 'https://s.click.aliexpress.com/e/_c3p6XFpC' },
  'corda-violino-dogal-green-label': { mercado_livre: 'https://meli.la/1vpUBRq', shopee: 'https://s.shopee.com.br/AUwYwQnB8J', aliexpress: 'https://s.click.aliexpress.com/e/_c3r6eMvk' },
  'corda-violino-dogal-r31-marchio-rosso-red-tag-chrome-violin-strings': { mercado_livre: 'https://meli.la/2V1XZMQ', shopee: 'https://s.shopee.com.br/80FDxpwhCq', aliexpress: 'https://s.click.aliexpress.com/e/_c3LZF6hy' },
  'corda-violino-dogal-t156oc-orchestra-chromesteel-violin-strings-synthetic-gut': { mercado_livre: 'https://meli.la/2YmEaqo', shopee: 'https://s.shopee.com.br/8AYeA8w3rt', aliexpress: 'https://s.click.aliexpress.com/e/_c3nHVRzo' },
  'corda-violino-dogal-t156sc-soloist-chromesteel-violin-strings-synthetic-gut-ball-end': { mercado_livre: 'https://meli.la/1bLKaTt', shopee: 'https://s.shopee.com.br/8Ks4MRvQWw', aliexpress: 'https://s.click.aliexpress.com/e/_c3Zajk8K' },
  'corda-violino-dogal-v21-green-tag-bronze-flatwound-violin-strings': { mercado_livre: 'https://meli.la/2mQtSdv', shopee: 'https://s.shopee.com.br/8VBUYkunBz', aliexpress: 'https://s.click.aliexpress.com/e/_c2yIPZa2' },
  'corda-violino-dogal-vivaldi-t81m-violin-strings-mt-stainless-aluminum-silver-syngut': { mercado_livre: 'https://meli.la/1jE2NwH', shopee: 'https://s.shopee.com.br/6VQQBDPZYT', aliexpress: 'https://s.click.aliexpress.com/e/_c43dmwM6' },
  'corda-violino-dogal-vivaldi-t83m-violin-strings-mt-synthetic-gut-and-sterling-silver': { mercado_livre: 'https://meli.la/1omS37w', shopee: 'https://s.shopee.com.br/60U9aIRTZO', aliexpress: 'https://s.click.aliexpress.com/e/_c4k56nVY' },
  'corda-violino-dominante-orchestral': { mercado_livre: 'https://meli.la/1auma3K', shopee: 'https://s.shopee.com.br/5VXsz4FT5q', aliexpress: 'https://s.click.aliexpress.com/e/_c3WTwZWS' },
  'corda-violino-dominante-orchestral-novo': { mercado_livre: 'https://meli.la/1SjMyR5', shopee: 'https://s.shopee.com.br/5LESmlG6Qp', aliexpress: 'https://s.click.aliexpress.com/e/_c41vSxUq' },
  'corda-violino-eletrico-aurora': { mercado_livre: 'https://meli.la/1xzS68X', shopee: 'https://s.shopee.com.br/gSdDgX7gs', aliexpress: 'https://s.click.aliexpress.com/e/_c3EalwaQ' },
  'corda-violino-eletrico-daddario-ns-contemporary': { mercado_livre: 'https://meli.la/2NZoNeJ', shopee: 'https://s.shopee.com.br/9KkbXaN0Mb', aliexpress: 'https://s.click.aliexpress.com/e/_c4roLmKm' },
  'corda-violino-eletrico-daddario-ns-traditional': { mercado_livre: 'https://meli.la/1TYCnuH', shopee: 'https://s.shopee.com.br/9V41jtMN1c', aliexpress: 'https://s.click.aliexpress.com/e/_c353nqhk' },
  'corda-violino-eletrico-dogal-e170-electrosound-chrome-electric-violin-strings': { aliexpress: 'https://s.click.aliexpress.com/e/_c30lQ5Vg' },
  'corda-violino-eletrico-dogal-e1705s-electrosound-5-string-electric-violin-strings': { aliexpress: 'https://s.click.aliexpress.com/e/_c34wyuHU' },
  'corda-violino-eletrico-dogal-e1705smw-electrosound-5-string-electric-violin-strings': { aliexpress: 'https://s.click.aliexpress.com/e/_c3LJsjsA' },
  'corda-violino-erudithus-01': { mercado_livre: 'https://meli.la/1Wsv8Dv', shopee: 'https://s.shopee.com.br/6AnZmbQqER', aliexpress: 'https://s.click.aliexpress.com/e/_c3DhoXGI' },
  'corda-violino-eurostring': { mercado_livre: 'https://meli.la/2T8fXh2', shopee: 'https://s.shopee.com.br/9fNRx2DW88', aliexpress: 'https://s.click.aliexpress.com/e/_c347RWZM' },
  'corda-violino-evah-pirazzi-neo': { mercado_livre: 'https://meli.la/2YGSzUD', shopee: 'https://s.shopee.com.br/3B9yCnFDVq', aliexpress: 'https://s.click.aliexpress.com/e/_c3WiDil4' },
  'corda-violino-for-tune-charm': { mercado_livre: 'https://meli.la/1dM9rsp', shopee: 'https://s.shopee.com.br/9pgs9LCsnB', aliexpress: 'https://s.click.aliexpress.com/e/_c3X0DCu2' },
  'corda-violino-giannini-geav': { mercado_livre: 'https://meli.la/313TKjF', shopee: 'https://s.shopee.com.br/3B9yD6pTC6', aliexpress: 'https://s.click.aliexpress.com/e/_c3h8ugRu' },
  'corda-violino-hill-e-w-e-hill-sons': { aliexpress: 'https://s.click.aliexpress.com/e/_c38lfoY2' },
  'corda-violino-jargar-evoke': { mercado_livre: 'https://meli.la/2NCsJiK', shopee: 'https://s.shopee.com.br/30qY0UFqqp', aliexpress: 'https://s.click.aliexpress.com/e/_c367dkGE' },
  'corda-violino-jargar-superior': { mercado_livre: 'https://meli.la/2dPP5cA', shopee: 'https://s.shopee.com.br/3VmobPDwpw', aliexpress: 'https://s.click.aliexpress.com/e/_c3gVIyKQ' },
  'corda-violino-jargar-young-talent': { mercado_livre: 'https://meli.la/1uPKBq9', shopee: 'https://s.shopee.com.br/3LTOP6EaAv', aliexpress: 'https://s.click.aliexpress.com/e/_c3EgGuKm' },
  'corda-violino-kaplan-golden-spiral-violin-e-strings': { mercado_livre: 'https://meli.la/1sjCsYF', shopee: 'https://s.shopee.com.br/3qPf01CgA2', aliexpress: 'https://s.click.aliexpress.com/e/_c4bMbOD8' },
  'corda-violino-larsen-aurora': { mercado_livre: 'https://meli.la/1VLmRFX', shopee: 'https://s.shopee.com.br/3qPf02GXMG', aliexpress: 'https://s.click.aliexpress.com/e/_c3dxhmY6' },
  'corda-violino-larsen-il-cannone': { mercado_livre: 'https://meli.la/1B8fGzH', shopee: 'https://s.shopee.com.br/3g6EnjHAhF', aliexpress: 'https://s.click.aliexpress.com/e/_c4DSKAZc' },
  'corda-violino-larsen-il-cannone-direct-focused': { mercado_livre: 'https://meli.la/2R5xRw8', shopee: 'https://s.shopee.com.br/3VmobQHo2E', aliexpress: 'https://s.click.aliexpress.com/e/_c357VJmi' },
  'corda-violino-larsen-il-cannone-direct-focused-solist': { mercado_livre: 'https://meli.la/2wvyGUp', shopee: 'https://s.shopee.com.br/3LTOP7IRND', aliexpress: 'https://s.click.aliexpress.com/e/_c3HM2TBk' },
  'corda-violino-larsen-il-cannone-gold': { mercado_livre: 'https://meli.la/2YCrY5e', shopee: 'https://s.shopee.com.br/3B9yCoJ4iC', aliexpress: 'https://s.click.aliexpress.com/e/_c4Nzzvpo' },
  'corda-violino-larsen-il-cannone-silver': { mercado_livre: 'https://meli.la/1mywyGP', shopee: 'https://s.shopee.com.br/2VuHPbGSvG', aliexpress: 'https://s.click.aliexpress.com/e/_c4arb1vg' },
  'corda-violino-larsen-il-cannone-solist': { mercado_livre: 'https://meli.la/1nYfYTM', shopee: 'https://s.shopee.com.br/2LarDIH6GF', aliexpress: 'https://s.click.aliexpress.com/e/_c2uGGzW2' },
  'corda-violino-larsen-original': { mercado_livre: 'https://meli.la/32s3uLe', shopee: 'https://s.shopee.com.br/80FDxhvWlM', aliexpress: 'https://s.click.aliexpress.com/e/_c2yNNFCq' },
  'corda-violino-larsen-tzigane': { aliexpress: 'https://s.click.aliexpress.com/e/_c3JDkkvk' },
  'corda-violino-larsen-virtuoso': { mercado_livre: 'https://meli.la/1UGQEhE', shopee: 'https://s.shopee.com.br/8AYeA0utQP', aliexpress: 'https://s.click.aliexpress.com/e/_c3x0XxnU' },
  'corda-violino-lenzner-goldbrokat-so-e': { mercado_livre: 'https://meli.la/2sh5we6', shopee: 'https://s.shopee.com.br/8Ks4MJuG5S', aliexpress: 'https://s.click.aliexpress.com/e/_c371BGHy' },
  'corda-violino-mauro-calixto-padrao': { mercado_livre: 'https://meli.la/1ofUgi9', shopee: 'https://s.shopee.com.br/30qY0nq6X5', aliexpress: 'https://s.click.aliexpress.com/e/_c3z5Ze1M' },
  'corda-violino-nicola-719-nf-4-4-fiddle-strings-silver-wound': { mercado_livre: 'https://meli.la/23aw7ej', shopee: 'https://s.shopee.com.br/3VmobioCWC', aliexpress: 'https://s.click.aliexpress.com/e/_c3ILIj6S' },
  'corda-violino-nig-nve804': { mercado_livre: 'https://meli.la/13heDB5', shopee: 'https://s.shopee.com.br/3LTOPPoprB', aliexpress: 'https://s.click.aliexpress.com/e/_c4ULx6nu' },
  'corda-violino-opal-titan': { mercado_livre: 'https://meli.la/2zACjxw', shopee: 'https://s.shopee.com.br/3qPf0KmvqI', aliexpress: 'https://s.click.aliexpress.com/e/_c3dfVyKI' },
  'corda-violino-orquezz-pro': { mercado_livre: 'https://meli.la/2CdB4kQ', shopee: 'https://s.shopee.com.br/W9D2FlHOi', aliexpress: 'https://s.click.aliexpress.com/e/_c3BbNC4w' },
  'corda-violino-paganini-pe950-aco': { mercado_livre: 'https://meli.la/2FjfqUT', shopee: 'https://s.shopee.com.br/Lpmpwlujh', aliexpress: 'https://s.click.aliexpress.com/e/_c3DsmDww' },
  'corda-violino-paganini-pe980-perlon': { mercado_livre: 'https://meli.la/2XzHG8E', shopee: 'https://s.shopee.com.br/BWMddmY4g', aliexpress: 'https://s.click.aliexpress.com/e/_c3klT9t0' },
  'corda-violino-pirastro-aricore': { mercado_livre: 'https://meli.la/2jrvE6e', shopee: 'https://s.shopee.com.br/1CwRKnBPf', aliexpress: 'https://s.click.aliexpress.com/e/_c4D1cjAK' },
  'corda-violino-pirastro-chromcor': { mercado_livre: 'https://meli.la/1PuHjJn', shopee: 'https://s.shopee.com.br/115TcHjWft', aliexpress: 'https://s.click.aliexpress.com/e/_c4cbxF9g' },
  'corda-violino-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/286Bx9r', shopee: 'https://s.shopee.com.br/80FDxirCkq', aliexpress: 'https://s.click.aliexpress.com/e/_c2RbFOwO' },
  'corda-violino-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/2hxwccV', shopee: 'https://s.shopee.com.br/8AYeA1qZPt', aliexpress: 'https://s.click.aliexpress.com/e/_c3v0b3bk' },
  'corda-violino-pirastro-flexocor-permanent': { shopee: 'https://s.shopee.com.br/1BOtpTik2u', aliexpress: 'https://s.click.aliexpress.com/e/_c3I70d4Q' },
  'corda-violino-pirastro-insula': { mercado_livre: 'https://meli.la/1Vf6DoM', shopee: 'https://s.shopee.com.br/6VQQBkhS7t', aliexpress: 'https://s.click.aliexpress.com/e/_c3FxwNfc' },
  'corda-violino-pirastro-obligato': { mercado_livre: 'https://meli.la/2T28TNk', shopee: 'https://s.shopee.com.br/8Ks4MKpw4w', aliexpress: 'https://s.click.aliexpress.com/e/_c44NF9NY' },
  'corda-violino-pirastro-passione': { mercado_livre: 'https://meli.la/1uXmzpY', shopee: 'https://s.shopee.com.br/907l9tIqcm', aliexpress: 'https://s.click.aliexpress.com/e/_c4myalea' },
  'corda-violino-pirastro-passione-solo': { mercado_livre: 'https://meli.la/14zF3KV', shopee: 'https://s.shopee.com.br/9ARBMCIDHp', aliexpress: 'https://s.click.aliexpress.com/e/_c3BQR014' },
  'corda-violino-pirastro-perpetual': { mercado_livre: 'https://meli.la/2NWWGwR', shopee: 'https://s.shopee.com.br/8fUulHK7Ik', aliexpress: 'https://s.click.aliexpress.com/e/_c4Prw82m' },
  'corda-violino-pirastro-piranito': { mercado_livre: 'https://meli.la/2R46JGc', shopee: 'https://s.shopee.com.br/qm3PykA0s', aliexpress: 'https://s.click.aliexpress.com/e/_c4PqUhrU' },
  'corda-violino-pirastro-synoxa': { mercado_livre: 'https://meli.la/1Cifhee', shopee: 'https://s.shopee.com.br/8poKxaJTxn', aliexpress: 'https://s.click.aliexpress.com/e/_c4UeuAwI' },
  'corda-violino-pirastro-tonica': { mercado_livre: 'https://meli.la/33wE5Hc', shopee: 'https://s.shopee.com.br/1BOtobVDfx', aliexpress: 'https://s.click.aliexpress.com/e/_c4tJNDqw' },
  'corda-violino-pirastro-wondertone-solo': { mercado_livre: 'https://meli.la/1KExL76', shopee: 'https://s.shopee.com.br/9fNRx7GJGy', aliexpress: 'https://s.click.aliexpress.com/e/_c3XhAcg6' },
  'corda-violino-prim-heavy': { mercado_livre: 'https://meli.la/2NCuRrg', shopee: 'https://s.shopee.com.br/8poKxbjTbE', aliexpress: 'https://s.click.aliexpress.com/e/_c303tRoq' },
  'corda-violino-prim-medium': { mercado_livre: 'https://meli.la/2LGfosn', shopee: 'https://s.shopee.com.br/8fUulIk6wD', aliexpress: 'https://s.click.aliexpress.com/e/_c2wlLH8W' },
  'corda-violino-pyramid-100-100-aluminum-violin-strings-ball-end': { mercado_livre: 'https://meli.la/1tXKQwc', shopee: 'https://s.shopee.com.br/9ARBMDiCvK', aliexpress: 'https://s.click.aliexpress.com/e/_c3BCkG1k' },
  'corda-violino-pyramid-108-100-gold-violin-ball-end': { mercado_livre: 'https://meli.la/1fEBCqk', shopee: 'https://s.shopee.com.br/907l9uiqGJ', aliexpress: 'https://s.click.aliexpress.com/e/_c32vgP5u' },
  'corda-violino-pyramid-130-000-syntha-core-violin-with-plain-1st-ball-end': { mercado_livre: 'https://meli.la/2526qyo', shopee: 'https://s.shopee.com.br/8AYeANm0xA', aliexpress: 'https://s.click.aliexpress.com/e/_c3WPIuIW' },
  'corda-violino-smart': { mercado_livre: 'https://meli.la/1KB1vhB', shopee: 'https://s.shopee.com.br/9ARBMFUGlM', aliexpress: 'https://s.click.aliexpress.com/e/_c32axj5g' },
  'corda-violino-strinberg-vs4': { mercado_livre: 'https://meli.la/2krGsrz', shopee: 'https://s.shopee.com.br/907l9wUu6L', aliexpress: 'https://s.click.aliexpress.com/e/_c4Mo4nOw' },
  'corda-violino-super-sensitive-red-label': { mercado_livre: 'https://meli.la/2iMFBnZ', shopee: 'https://s.shopee.com.br/8poKxdVXRK', aliexpress: 'https://s.click.aliexpress.com/e/_c37mEQcw' },
  'corda-violino-super-sensitive-sensicore': { mercado_livre: 'https://meli.la/1vZXJEC', shopee: 'https://s.shopee.com.br/8fUulKWAmJ', aliexpress: 'https://s.click.aliexpress.com/e/_c3EIw11C' },
  'corda-violino-thomastik-alphayue': { mercado_livre: 'https://meli.la/1UCh5Ss', shopee: 'https://s.shopee.com.br/1CwQRnKhf', aliexpress: 'https://s.click.aliexpress.com/e/_c4KyNdUI' },
  'corda-violino-thomastik-dominant': { mercado_livre: 'https://meli.la/1kVGDBf', shopee: 'https://s.shopee.com.br/AAJiX7Jpfo', aliexpress: 'https://s.click.aliexpress.com/e/_c3i8PbVo' },
  'corda-violino-thomastik-dominant-pro': { mercado_livre: 'https://meli.la/2k9GwWH', shopee: 'https://s.shopee.com.br/8VBUZ1Wo7I', aliexpress: 'https://s.click.aliexpress.com/e/_c3Mx8iEq' },
  'corda-violino-thomastik-evertone': { mercado_livre: 'https://meli.la/1Vzcqj1', shopee: 'https://s.shopee.com.br/60U9apjM8o', aliexpress: 'https://s.click.aliexpress.com/e/_c3zXoatG' },
  'corda-violino-thomastik-infeld-blue': { mercado_livre: 'https://meli.la/2SBiBsY', shopee: 'https://s.shopee.com.br/2qX7od52Pp', aliexpress: 'https://s.click.aliexpress.com/e/_c3XINgyw' },
  'corda-violino-thomastik-peter-infeld-pi': { mercado_livre: 'https://meli.la/1rG6oTF', shopee: 'https://s.shopee.com.br/30qY0w4P4s', aliexpress: 'https://s.click.aliexpress.com/e/_c38xGZHo' },
  'corda-violino-thomastik-prazision': { mercado_livre: 'https://meli.la/19axtMw', shopee: 'https://s.shopee.com.br/3B9yDF3ljv', aliexpress: 'https://s.click.aliexpress.com/e/_c3OHNZYO' },
  'corda-violino-thomastik-rondo': { mercado_livre: 'https://meli.la/2zuXVoF', shopee: 'https://s.shopee.com.br/3LTOPY38Oy', aliexpress: 'https://s.click.aliexpress.com/e/_c41FVwZM' },
  'corda-violino-thomastik-rondo-gold': { mercado_livre: 'https://meli.la/1hzFQ74', shopee: 'https://s.shopee.com.br/3Vmobr2V41', aliexpress: 'https://s.click.aliexpress.com/e/_c3hKXJ7k' },
  'corda-violino-thomastik-spirit': { mercado_livre: 'https://meli.la/1oiDKGR', shopee: 'https://s.shopee.com.br/1BOtoaitKu', aliexpress: 'https://s.click.aliexpress.com/e/_c451P8no' },
  'corda-violino-thomastik-superflexible': { mercado_livre: 'https://meli.la/2uRg4JB', shopee: 'https://s.shopee.com.br/BWMckmhMg', aliexpress: 'https://s.click.aliexpress.com/e/_c2Rltcwq' },
  'corda-violino-thomastik-ti': { mercado_livre: 'https://meli.la/2QSgBeF', shopee: 'https://s.shopee.com.br/5frJBrBaFr', aliexpress: 'https://s.click.aliexpress.com/e/_c3BDSfLG' },
  'corda-violino-thomastik-vision': { mercado_livre: 'https://meli.la/1XyoGNz', shopee: 'https://s.shopee.com.br/4fym01FOHg', aliexpress: 'https://s.click.aliexpress.com/e/_c3Yf2Mzc' },
  'corda-violino-thomastik-vision-solo': { mercado_livre: 'https://meli.la/2VTaWgU', shopee: 'https://s.shopee.com.br/4qICCKEkwj', aliexpress: 'https://s.click.aliexpress.com/e/_c32c3AoK' },
  'corda-violino-thomastik-vision-tit-orq': { mercado_livre: 'https://meli.la/2qERWGP', shopee: 'https://s.shopee.com.br/50bcOdE7bm', aliexpress: 'https://s.click.aliexpress.com/e/_c40Mo7bG' },
  'corda-violino-thomastik-vision-tit-solo': { mercado_livre: 'https://meli.la/1CRoyRp', shopee: 'https://s.shopee.com.br/5Av2awDUGp', aliexpress: 'https://s.click.aliexpress.com/e/_c3kTGF5C' },
  'corda-violino-warchal-amber': { mercado_livre: 'https://meli.la/1q1MVnq', shopee: 'https://s.shopee.com.br/1qeacq3EVP', aliexpress: 'https://s.click.aliexpress.com/e/_c3Cxlzjc' },
  'corda-violino-warchal-ametyst': { mercado_livre: 'https://meli.la/2QH3ftu', shopee: 'https://s.shopee.com.br/20y0p92bAS', aliexpress: 'https://s.click.aliexpress.com/e/_c4c19rjy' },
  'corda-violino-warchal-avantgarde-a': { mercado_livre: 'https://meli.la/2aAbKfA', shopee: 'https://s.shopee.com.br/2BHR1S1xpV', aliexpress: 'https://s.click.aliexpress.com/e/_c4bb6x8e' },
  'corda-violino-warchal-brilliant': { mercado_livre: 'https://meli.la/2qLgYjw', shopee: 'https://s.shopee.com.br/2LarDl1KUY', aliexpress: 'https://s.click.aliexpress.com/e/_c308MPE2' },
  'corda-violino-warchal-brilliant-vintage': { mercado_livre: 'https://meli.la/1jaa8HV', shopee: 'https://s.shopee.com.br/2VuHQ40h9b', aliexpress: 'https://s.click.aliexpress.com/e/_c3YyD6Zk' },
  'corda-violino-warchal-karneol': { mercado_livre: 'https://meli.la/24canT6', shopee: 'https://s.shopee.com.br/1BOtpdaAHB', aliexpress: 'https://s.click.aliexpress.com/e/_c2xmsbkW' },
  'corda-violino-warchal-russian-a': { mercado_livre: 'https://meli.la/12HAWMB', shopee: 'https://s.shopee.com.br/gSdEic4I6', aliexpress: 'https://s.click.aliexpress.com/e/_c37XlNyI' },
  'corda-violino-warchal-the-beast': { mercado_livre: 'https://meli.la/2EuvriN', shopee: 'https://s.shopee.com.br/qm3R1bQx9', aliexpress: 'https://s.click.aliexpress.com/e/_c3QUiKWm' },
  'corda-violino-warchal-timbre': { mercado_livre: 'https://meli.la/139tAL1', shopee: 'https://s.shopee.com.br/Lpmq6dKy4', aliexpress: 'https://s.click.aliexpress.com/e/_c3lYGBTc' },
  'corda-violoncelo-daddario-helicore': { mercado_livre: 'https://meli.la/1wsb4qj', shopee: 'https://s.shopee.com.br/gSdDVkMk1', aliexpress: 'https://s.click.aliexpress.com/e/_c4chqXOK' },
  'corda-violoncelo-daddario-kaplan': { mercado_livre: 'https://meli.la/2Z4rkeq', shopee: 'https://s.shopee.com.br/qm3PojjP2', aliexpress: 'https://s.click.aliexpress.com/e/_c3sTVerY' },
  'corda-violoncelo-daddario-prelude': { mercado_livre: 'https://meli.la/1TjjsJx', shopee: 'https://s.shopee.com.br/1BOtoQiSj8', aliexpress: 'https://s.click.aliexpress.com/e/_c4oSEo4i' },
  'corda-violoncelo-jargar-classic': { mercado_livre: 'https://meli.la/2DiE1gk', shopee: 'https://s.shopee.com.br/115Tc7j647', aliexpress: 'https://s.click.aliexpress.com/e/_c4LMvnDs' },
  'corda-violoncelo-jargar-superior': { mercado_livre: 'https://meli.la/24uSReW', shopee: 'https://s.shopee.com.br/1LiK0kPtTx', aliexpress: 'https://s.click.aliexpress.com/e/_c3y5sIPg' },
  'corda-violoncelo-larsen-magnacore': { mercado_livre: 'https://meli.la/2RAzULL', shopee: 'https://s.shopee.com.br/1W1kD0DGvG', aliexpress: 'https://s.click.aliexpress.com/e/_c3TOqdkm' },
  'corda-violoncelo-larsen-original': { mercado_livre: 'https://meli.la/2DTjsDo', shopee: 'https://s.shopee.com.br/9V41jiQkGR', aliexpress: 'https://s.click.aliexpress.com/e/_c3StqCy2' },
  'corda-violoncelo-larsen-soloist': { mercado_livre: 'https://meli.la/2EH7UJB', shopee: 'https://s.shopee.com.br/1LiK0hDuGF', aliexpress: 'https://s.click.aliexpress.com/e/_c3FI0ieO' },
  'corda-violoncelo-larsen-sovereign': { mercado_livre: 'https://meli.la/2NHBh6f', shopee: 'https://s.shopee.com.br/6AnZn8iinr', aliexpress: 'https://s.click.aliexpress.com/e/_c3w8Oh26' },
  'corda-violoncelo-pirastro-evah-pirazzi': { mercado_livre: 'https://meli.la/12qveGY', shopee: 'https://s.shopee.com.br/3Vmoaha3IH', aliexpress: 'https://s.click.aliexpress.com/e/_c38IKQk6' },
  'corda-violoncelo-pirastro-evah-pirazzi-gold': { mercado_livre: 'https://meli.la/2sWrDtE', shopee: 'https://s.shopee.com.br/3g6En0ZPxK', aliexpress: 'https://s.click.aliexpress.com/e/_c3Og9xMm' },
  'corda-violoncelo-pirastro-obligato': { mercado_livre: 'https://meli.la/12Sb3LW', shopee: 'https://s.shopee.com.br/3qPezJYmcN', aliexpress: 'https://s.click.aliexpress.com/e/_c3Z7Owoi' },
  'corda-violoncelo-pirastro-passione': { mercado_livre: 'https://meli.la/1Lx5emM', shopee: 'https://s.shopee.com.br/LpmotldPv', aliexpress: 'https://s.click.aliexpress.com/e/_c3JhFyRo' },
  'corda-violoncelo-pirastro-perpetual': { mercado_livre: 'https://meli.la/331uMgJ', shopee: 'https://s.shopee.com.br/3LTOOOagdE', aliexpress: 'https://s.click.aliexpress.com/e/_c3I1yMhM' },
  'corda-violoncelo-thomastik-dominant': { mercado_livre: 'https://meli.la/27fbHk9', shopee: 'https://s.shopee.com.br/4VfLmXWFGR', aliexpress: 'https://s.click.aliexpress.com/e/_c4c7wxjG' },
  'corda-violoncelo-thomastik-peter-infeld': { mercado_livre: 'https://meli.la/1hsS7zU', shopee: 'https://s.shopee.com.br/5frJCDkcom', aliexpress: 'https://s.click.aliexpress.com/e/_c33bJQjg' },
  'corda-violoncelo-thomastik-rondo': { mercado_livre: 'https://meli.la/2E5LTHw', shopee: 'https://s.shopee.com.br/AAJiWwOCud', aliexpress: 'https://s.click.aliexpress.com/e/_c4r8HPVg' },
  'corda-violoncelo-thomastik-rondo-experience': { mercado_livre: 'https://meli.la/1NQYebH', shopee: 'https://s.shopee.com.br/5qAjOWjzTp', aliexpress: 'https://s.click.aliexpress.com/e/_c4FPTtKi' },
  'corda-violoncelo-thomastik-spirocore-tungsten': { mercado_livre: 'https://meli.la/1noU9ub', shopee: 'https://s.shopee.com.br/AKd8jFNZZc', aliexpress: 'https://s.click.aliexpress.com/e/_c4bM9LWa' },
  'corda-violoncelo-thomastik-versum': { mercado_livre: 'https://meli.la/24t9r69', shopee: 'https://s.shopee.com.br/AUwYvYMwEf', aliexpress: 'https://s.click.aliexpress.com/e/_c40NWVyO' },
  'corda-violoncelo-thomastik-versum-solo': { mercado_livre: 'https://meli.la/2N15yjd', shopee: 'https://s.shopee.com.br/A00IKdOqFa', aliexpress: 'https://s.click.aliexpress.com/e/_c4nW7wYK' },
  'd-addario-zyex': { aliexpress: 'https://s.click.aliexpress.com/e/_c415drby' },
  'eletrico-intermediario-stagg-hofma': { aliexpress: 'https://s.click.aliexpress.com/e/_c4KWIVBU' },
  'espaleira-bonmusica-violino': { mercado_livre: 'https://meli.la/2phJoBs', shopee: 'https://s.shopee.com.br/A00IKt5BAv', aliexpress: 'https://s.click.aliexpress.com/e/_c2yFwLsQ' },
  'espaleira-dolphin-estudante-violino-viola': { mercado_livre: 'https://meli.la/1dmMphz', aliexpress: 'https://s.click.aliexpress.com/e/_c3FTTx3M' },
  'espaleira-esponja-almofada-estudante-violino': { mercado_livre: 'https://meli.la/1p2CgoQ', aliexpress: 'https://s.click.aliexpress.com/e/_c3De7KlU' },
  'espaleira-everest-violino': { mercado_livre: 'https://meli.la/1i2eZZ8', shopee: 'https://s.shopee.com.br/AKd8jV3uV1', aliexpress: 'https://s.click.aliexpress.com/e/_c34u5pF4' },
  'espaleira-fom-me-044-violino-viola': { mercado_livre: 'https://meli.la/15hc5Ho', aliexpress: 'https://s.click.aliexpress.com/e/_c4EVsi0a' },
  'espaleira-fom-me-054-violino-viola': { mercado_livre: 'https://meli.la/1nnLt1M', aliexpress: 'https://s.click.aliexpress.com/e/_c3Pjenzu' },
  'espaleira-kun-bravo-violino': { mercado_livre: 'https://meli.la/2MAR25s', shopee: 'https://s.shopee.com.br/8Ks4LoPGUF', aliexpress: 'https://s.click.aliexpress.com/e/_c3IOUZPG' },
  'espaleira-kun-collapsible-violino': { mercado_livre: 'https://meli.la/1QPHgD9', shopee: 'https://s.shopee.com.br/8Ks4LpBWYZ', aliexpress: 'https://s.click.aliexpress.com/e/_c450Dh4W' },
  'espaleira-kun-original-violino': { mercado_livre: 'https://meli.la/32NZD1r', shopee: 'https://s.shopee.com.br/8VBUY7Od9G', aliexpress: 'https://s.click.aliexpress.com/e/_c3XRxlrM' },
  'espaleira-mach-one-maple-violino': { mercado_livre: 'https://meli.la/1xR5WSX', shopee: 'https://s.shopee.com.br/AUwYvo3HA2', aliexpress: 'https://s.click.aliexpress.com/e/_c4sgP0vc' },
  'espaleira-michael-estudante-violino-viola': { mercado_livre: 'https://meli.la/2nc5ptB', aliexpress: 'https://s.click.aliexpress.com/e/_c4CWmpr4' },
  'espaleira-olipane': { mercado_livre: 'https://meli.la/28ZRMWG', aliexpress: 'https://s.click.aliexpress.com/e/_c3YA67Zg' },
  'espaleira-orquezz-violino-viola': { mercado_livre: 'https://meli.la/1ZpzpSP', aliexpress: 'https://s.click.aliexpress.com/e/_c38OALls' },
  'espaleira-paganini-violino-viola': { mercado_livre: 'https://meli.la/22gisf7', aliexpress: 'https://s.click.aliexpress.com/e/_c4rCvOnY' },
  'espaleira-pirastro-korfkerrest': { mercado_livre: 'https://meli.la/1q8uoGY', shopee: 'https://s.shopee.com.br/1CwQWTe4Q', aliexpress: 'https://s.click.aliexpress.com/e/_c3HYWlXc' },
  'espaleira-playonair-violino': { mercado_livre: 'https://meli.la/193huip', shopee: 'https://s.shopee.com.br/115TcMPq2e', aliexpress: 'https://s.click.aliexpress.com/e/_c3wJs4AI' },
  'espaleira-soli-strings': { mercado_livre: 'https://meli.la/1CzJt2i', aliexpress: 'https://s.click.aliexpress.com/e/_c4bt5Y4K' },
  'espaleira-spalla-estudante-violino-viola': { mercado_livre: 'https://meli.la/1H3jBao', aliexpress: 'https://s.click.aliexpress.com/e/_c3bGPkae' },
  'espaleira-viva-la-musica-violino': { mercado_livre: 'https://meli.la/2LhgLpW', shopee: 'https://s.shopee.com.br/BWMcpT0jT', aliexpress: 'https://s.click.aliexpress.com/e/_c4pN6gEm' },
  'espaleira-wolf-forte-primo': { mercado_livre: 'https://meli.la/1vL2ReX', aliexpress: 'https://s.click.aliexpress.com/e/_c4OLAmQO' },
  'espaleira-wolf-forte-secondo-violino': { mercado_livre: 'https://meli.la/1Duu4uP', shopee: 'https://s.shopee.com.br/AAJiXC4Xpw', aliexpress: 'https://s.click.aliexpress.com/e/_c4EgmDjk' },
  'espaleira-wolf-standard-primo': { mercado_livre: 'https://meli.la/2G2jTrh', aliexpress: 'https://s.click.aliexpress.com/e/_c3jZL6Oq' },
  'espaleira-wolf-standard-secondo': { mercado_livre: 'https://meli.la/2tkMQDE', aliexpress: 'https://s.click.aliexpress.com/e/_c3tZRDZo' },
  'espaleira-wolf-superflexible': { mercado_livre: 'https://meli.la/1UroyZZ', aliexpress: 'https://s.click.aliexpress.com/e/_c3Dj20lG' },
  'espigao-aco-padrao': { mercado_livre: 'https://meli.la/32gM1bY', aliexpress: 'https://s.click.aliexpress.com/e/_c456zCXg' },
  'espigao-carbono-reto': { mercado_livre: 'https://meli.la/14bjF3i', aliexpress: 'https://s.click.aliexpress.com/e/_c34AbPaK' },
  'espigao-curvo-tortelier': { mercado_livre: 'https://meli.la/1mhrY7T', aliexpress: 'https://s.click.aliexpress.com/e/_c3E913pY' },
  'espigao-fibra-de-carbono-contrabaixo-acustico': { mercado_livre: 'https://meli.la/1zkZg49', shopee: 'https://s.shopee.com.br/8AYe9jSuEu', aliexpress: 'https://s.click.aliexpress.com/e/_c2uO051Y' },
  'espigao-titanio-tungstenio': { mercado_livre: 'https://meli.la/1VLvm9A', aliexpress: 'https://s.click.aliexpress.com/e/_c3MReVLy' },
  'estandarte-abs-estudante': { mercado_livre: 'https://meli.la/33bFckE', aliexpress: 'https://s.click.aliexpress.com/e/_c4UDWUgE' },
  'estandarte-buxo-boxwood': { mercado_livre: 'https://meli.la/137fSvq', aliexpress: 'https://s.click.aliexpress.com/e/_c3XvHUoS' },
  'estandarte-cello-wittner': { mercado_livre: 'https://meli.la/1t5JL5r', aliexpress: 'https://s.click.aliexpress.com/e/_c2QSBUc6' },
  'estandarte-ebano': { mercado_livre: 'https://meli.la/25mLWJz', aliexpress: 'https://s.click.aliexpress.com/e/_c4aTrkLY' },
  'estandarte-fibra-carbono': { mercado_livre: 'https://meli.la/1bkscBQ', aliexpress: 'https://s.click.aliexpress.com/e/_c39UK4JY' },
  'estandarte-harmonie-acustico': { mercado_livre: 'https://meli.la/1J7AqNv', aliexpress: 'https://s.click.aliexpress.com/e/_c35Y22em' },
  'estandarte-jacaranda-rosewood': { mercado_livre: 'https://meli.la/1c7WJ3r', aliexpress: 'https://s.click.aliexpress.com/e/_c2xMVFhs' },
  'estandarte-titanio': { mercado_livre: 'https://meli.la/2oXLsca', aliexpress: 'https://s.click.aliexpress.com/e/_c40KugDk' },
  'estojo-bag-acolchoada-10mm-contrabaixo': { mercado_livre: 'https://meli.la/1YytfVp', aliexpress: 'https://s.click.aliexpress.com/e/_c3CrqEVy' },
  'estojo-bag-acolchoada-25mm-contrabaixo': { mercado_livre: 'https://meli.la/2CvJy7z', aliexpress: 'https://s.click.aliexpress.com/e/_c37Nin9s' },
  'estojo-bag-rodas-pro-contrabaixo': { mercado_livre: 'https://meli.la/22Cwn4d', aliexpress: 'https://s.click.aliexpress.com/e/_c3Lmhpzs' },
  'estojo-bam-hightech-contoured-violino': { mercado_livre: 'https://meli.la/1LrRm6p', shopee: 'https://s.shopee.com.br/5LESmTEA6h', aliexpress: 'https://s.click.aliexpress.com/e/_c3HO4LOE' },
  'estojo-bobelock-half-moon-violino': { mercado_livre: 'https://meli.la/1mRW4fd', shopee: 'https://s.shopee.com.br/7pvnl44e2C', aliexpress: 'https://s.click.aliexpress.com/e/_c3WDSohy' },
  'estojo-flight-carbono-contrabaixo': { mercado_livre: 'https://meli.la/1urbJci', aliexpress: 'https://s.click.aliexpress.com/e/_c3FMISJo' },
  'estojo-gewa-pure-violino': { mercado_livre: 'https://meli.la/2czrCd2', shopee: 'https://s.shopee.com.br/2VuHPHOXnl', aliexpress: 'https://s.click.aliexpress.com/e/_c3qrX17G' },
  'estojo-jakob-winter-violino': { mercado_livre: 'https://meli.la/34fLZmC', shopee: 'https://s.shopee.com.br/20y0oMQRog', aliexpress: 'https://s.click.aliexpress.com/e/_c3QUkZ2w' },
  'estojo-musafia-violino': { mercado_livre: 'https://meli.la/28ADPRb', shopee: 'https://s.shopee.com.br/2LarCyPB8i', aliexpress: 'https://s.click.aliexpress.com/e/_c2QQNZBk' },
  'estojo-pedi-violino': { mercado_livre: 'https://meli.la/2HM98gp', shopee: 'https://s.shopee.com.br/2BHR0fPoTj', aliexpress: 'https://s.click.aliexpress.com/e/_c3Ck0j2i' },
  'estojo-protec-max-violino': { mercado_livre: 'https://meli.la/2CNZbAM', shopee: 'https://s.shopee.com.br/1gLAPkRiUe', aliexpress: 'https://s.click.aliexpress.com/e/_c4caZMyE' },
  'estojo-semi-rigido-contrabaixo': { mercado_livre: 'https://meli.la/2LCbLz2', aliexpress: 'https://s.click.aliexpress.com/e/_c4FOxYB0' },
  'estojo-superlight-violino': { mercado_livre: 'https://meli.la/2hQResA', shopee: 'https://s.shopee.com.br/AKd8jglWIS', aliexpress: 'https://s.click.aliexpress.com/e/_c44CpkM6' },
  'estojo-violino-abs-rigido': { mercado_livre: 'https://meli.la/2dW8kTj', shopee: 'https://s.shopee.com.br/8poL0RmlSM', aliexpress: 'https://s.click.aliexpress.com/e/_c4mmdkFC' },
  'estojo-violino-dasons-termico': { mercado_livre: 'https://meli.la/1SBxAm6', shopee: 'https://s.shopee.com.br/9ARBP3lUmO', aliexpress: 'https://s.click.aliexpress.com/e/_c3WxXmVG' },
  'estojo-violino-gota-termico-orquezz': { mercado_livre: 'https://meli.la/1gzofH2', shopee: 'https://s.shopee.com.br/9V41nfkE6Q', aliexpress: 'https://s.click.aliexpress.com/e/_c4X3k9hs' },
  'estojo-violino-retangular-termico-orquezz': { mercado_livre: 'https://meli.la/2Zo3qAw', shopee: 'https://s.shopee.com.br/9KkbbMkrRP', aliexpress: 'https://s.click.aliexpress.com/e/_c3xzcmLC' },
  'estojo-violino-tarttan-standard': { mercado_livre: 'https://meli.la/1eaFbBg', shopee: 'https://s.shopee.com.br/907lCkm87N', aliexpress: 'https://s.click.aliexpress.com/e/_c4tCGEz8' },
  'jargar-classic': { aliexpress: 'https://s.click.aliexpress.com/e/_c4PbaFpo' },
  'ns-design-wav-nxta': { aliexpress: 'https://s.click.aliexpress.com/e/_c4CJjln8' },
  'pirastro-eudoxa': { aliexpress: 'https://s.click.aliexpress.com/e/_c3fP1B2K' },
  'pirastro-flexocor-permanent': { aliexpress: 'https://s.click.aliexpress.com/e/_c3wK2eeQ' },
  'pirastro-gold-label': { aliexpress: 'https://s.click.aliexpress.com/e/_c2QuMmD4' },
  'pirastro-oliv': { aliexpress: 'https://s.click.aliexpress.com/e/_c3LFRnRc' },
  'pirastro-violino': { aliexpress: 'https://s.click.aliexpress.com/e/_c3hIslKK' },
  'queixeira-berber-violino-viola': { mercado_livre: 'https://meli.la/1Vo5ouc', shopee: 'https://s.shopee.com.br/1BOtog7L49', aliexpress: 'https://s.click.aliexpress.com/e/_c4LnMoDy' },
  'queixeira-flesch-central-violino': { mercado_livre: 'https://meli.la/1dmseCD', shopee: 'https://s.shopee.com.br/1CwQXBmQs', aliexpress: 'https://s.click.aliexpress.com/e/_c3yhDkmQ' },
  'queixeira-guarneri-violino-ebano': { mercado_livre: 'https://meli.la/1xCrAdm', shopee: 'https://s.shopee.com.br/1BOtofPChh', aliexpress: 'https://s.click.aliexpress.com/e/_c42nibAE' },
  'queixeira-kaufman-violino': { mercado_livre: 'https://meli.la/1i7fDsM', shopee: 'https://s.shopee.com.br/W9D1S9sPx', aliexpress: 'https://s.click.aliexpress.com/e/_c3p9tlnM' },
  'queixeira-sas-violino': { mercado_livre: 'https://meli.la/1kPAUSJ', shopee: 'https://s.shopee.com.br/BWMcqB95v', aliexpress: 'https://s.click.aliexpress.com/e/_c33QGX8I' },
  'queixeira-teka-violino': { mercado_livre: 'https://meli.la/22R1jxs', shopee: 'https://s.shopee.com.br/gSdDkR6ic', aliexpress: 'https://s.click.aliexpress.com/e/_c3WegmjY' },
  'queixeira-vermeer-violino': { mercado_livre: 'https://meli.la/2Nh9ZYr', shopee: 'https://s.shopee.com.br/115TcN7yP6', aliexpress: 'https://s.click.aliexpress.com/e/_c3ZBXBb8' },
  'queixeira-wittner-side-mount-violino': { mercado_livre: 'https://meli.la/1SNJprb', shopee: 'https://s.shopee.com.br/7pvnkwYgeO', aliexpress: 'https://s.click.aliexpress.com/e/_c3YwhfAS' },
  'quiver-couro-arco-contrabaixo-acustico': { mercado_livre: 'https://meli.la/13ARoec', shopee: 'https://s.shopee.com.br/1CwQl5zKX', aliexpress: 'https://s.click.aliexpress.com/e/_c4O95EII' },
  'strings-pirastro-chorda-violin': { aliexpress: 'https://s.click.aliexpress.com/e/_c3jHSATC' },
  'suporte-pedestal-dobravel-contrabaixo-acustico': { mercado_livre: 'https://meli.la/29qsQTa', shopee: 'https://s.shopee.com.br/BWMd45LzY', aliexpress: 'https://s.click.aliexpress.com/e/_c3aRc33U' },
  'surdina-artino-estudo': { mercado_livre: 'https://meli.la/1Wk1ijs', aliexpress: 'https://s.click.aliexpress.com/e/_c2ynHhGI' },
  'surdina-artino-practice-mute-violino': { mercado_livre: 'https://meli.la/1Mzn7zr', shopee: 'https://s.shopee.com.br/7KzXAGPidh', aliexpress: 'https://s.click.aliexpress.com/e/_c4PUhvyq' },
  'surdina-bech-magnetica': { mercado_livre: 'https://meli.la/2yEx6Hf', aliexpress: 'https://s.click.aliexpress.com/e/_c3sGUowA' },
  'surdina-borracha-5-dentes': { mercado_livre: 'https://meli.la/2xUDBqF', aliexpress: 'https://s.click.aliexpress.com/e/_c2wLYQ3s' },
  'surdina-catriona-orquestra': { mercado_livre: 'https://meli.la/33AznQj', aliexpress: 'https://s.click.aliexpress.com/e/_c35e01tC' },
  'surdina-cello-tourte': { mercado_livre: 'https://meli.la/1jSj9XP', aliexpress: 'https://s.click.aliexpress.com/e/_c4CHbFps' },
  'surdina-cello-ultra-borracha': { mercado_livre: 'https://meli.la/14GCu1D', aliexpress: 'https://s.click.aliexpress.com/e/_c3CMdIim' },
  'surdina-contrabaixo-borracha': { mercado_livre: 'https://meli.la/1CVzXbn', aliexpress: 'https://s.click.aliexpress.com/e/_c3GasdI2' },
  'surdina-metal-pesada': { mercado_livre: 'https://meli.la/1pAP1jV', aliexpress: 'https://s.click.aliexpress.com/e/_c3MYEkca' },
  'surdina-tourte-2-furos': { mercado_livre: 'https://meli.la/16kNNXs', aliexpress: 'https://s.click.aliexpress.com/e/_c4O6TCuS' },
  'surdina-tourte-redonda': { mercado_livre: 'https://meli.la/1LhfuZM', aliexpress: 'https://s.click.aliexpress.com/e/_c3JZ6mG6' },
  'thomastik-dynamo': { aliexpress: 'https://s.click.aliexpress.com/e/_c4qgZa4a' },
  'thomastik-dynamo-solo': { aliexpress: 'https://s.click.aliexpress.com/e/_c4cULlZo' },
  'thomastik-infeld-red': { aliexpress: 'https://s.click.aliexpress.com/e/_c31Y9EVc' },
  'thomastik-spirocore': { aliexpress: 'https://s.click.aliexpress.com/e/_c4sVcK2W' },
  'thomastik-superflexible': { aliexpress: 'https://s.click.aliexpress.com/e/_c36BlrXc' },
  'tipo-eletrico-intermediario': { mercado_livre: 'https://meli.la/1yBv2i4', aliexpress: 'https://s.click.aliexpress.com/e/_c38TODtY' },
  'tipo-eletrico-ns-design': { mercado_livre: 'https://meli.la/1TpL3r9', aliexpress: 'https://s.click.aliexpress.com/e/_c3sR5KeI' },
  'tipo-eletrico-wood-bridge': { mercado_livre: 'https://meli.la/2t9auDC', aliexpress: 'https://s.click.aliexpress.com/e/_c4nPkkNG' },
  'tipo-eletrico-yamaha-yev': { mercado_livre: 'https://meli.la/1cHnuwH', aliexpress: 'https://s.click.aliexpress.com/e/_c417tRCW' },
  'tipo-eletrico-yamaha-ysv': { mercado_livre: 'https://meli.la/1aDaubK', aliexpress: 'https://s.click.aliexpress.com/e/_c3NKDd5u' },
  'viola-de-arco-barroco-setup-historico': { mercado_livre: 'https://meli.la/2TLGSjP', aliexpress: 'https://s.click.aliexpress.com/e/_c3rN3Lse' },
  'viola-de-arco-eletroacustico-hibrido-profissional': { mercado_livre: 'https://meli.la/2Thib6m', aliexpress: 'https://s.click.aliexpress.com/e/_c3Y4ucEO' },
  'viola-de-arco-iniciante-estudante': { mercado_livre: 'https://meli.la/1yb52DF', aliexpress: 'https://s.click.aliexpress.com/e/_c4qVj6QI' },
  'viola-de-arco-intermediario-madeira-envelhecida': { mercado_livre: 'https://meli.la/1NqCqdc', aliexpress: 'https://s.click.aliexpress.com/e/_c3XSvEIW' },
  'viola-de-arco-luthier-artesanal-brasileiro': { mercado_livre: 'https://meli.la/1wEaMat', aliexpress: 'https://s.click.aliexpress.com/e/_c3Mp7D74' },
  'viola-de-arco-madeira-macica-estudante': { mercado_livre: 'https://meli.la/13zXgeV', aliexpress: 'https://s.click.aliexpress.com/e/_c4TPjtBk' },
  'viola-de-arco-master-europeu-luthier': { mercado_livre: 'https://meli.la/11fUcZ3', aliexpress: 'https://s.click.aliexpress.com/e/_c2yrLAEO' },
  'viola-de-arco-profissional-verniz-a-oleo': { mercado_livre: 'https://meli.la/1u31qxd', aliexpress: 'https://s.click.aliexpress.com/e/_c3le4loW' },
  'violino-4-4-iniciante-estudante': { mercado_livre: 'https://meli.la/2Ex4hMT', shopee: 'https://s.shopee.com.br/AAJiXNm9dT', aliexpress: 'https://s.click.aliexpress.com/e/_c3D2k8zc' },
  'violino-4-4-madeira-macica-estudante': { mercado_livre: 'https://meli.la/1rPkUJ6', shopee: 'https://s.shopee.com.br/9fNRwSo3eO', aliexpress: 'https://s.click.aliexpress.com/e/_c3jTqbrM' },
  'violino-barroco-setup-historico': { mercado_livre: 'https://meli.la/2FFzgaG', shopee: 'https://s.shopee.com.br/5frJB7pgNL', aliexpress: 'https://s.click.aliexpress.com/e/_c34kx7hY' },
  'violino-eletrico-corpo-solido': { mercado_livre: 'https://meli.la/2aouULm', shopee: 'https://s.shopee.com.br/8poKwxQMsy', aliexpress: 'https://s.click.aliexpress.com/e/_c3Tf5nf4' },
  'violino-eletroacustico-hibrido-profissional': { mercado_livre: 'https://meli.la/1kvtGJQ', shopee: 'https://s.shopee.com.br/8fUukeR0Dx', aliexpress: 'https://s.click.aliexpress.com/e/_c2wspkRg' },
  'violino-intermediario-madeira-envelhecida': { mercado_livre: 'https://meli.la/1yPCTeq', shopee: 'https://s.shopee.com.br/6L6zyLn91P', aliexpress: 'https://s.click.aliexpress.com/e/_c4NETaSA' },
  'violino-luthier-artesanal-brasileiro': { mercado_livre: 'https://meli.la/1mLajMy', shopee: 'https://s.shopee.com.br/5LESmVqx3F', aliexpress: 'https://s.click.aliexpress.com/e/_c3PB86Wm' },
  'violino-master-europeu-luthier': { mercado_livre: 'https://meli.la/28QRifW', shopee: 'https://s.shopee.com.br/5qAjNQp32M', aliexpress: 'https://s.click.aliexpress.com/e/_c2JRKeJg' },
  'violino-profissional-verniz-a-oleo': { mercado_livre: 'https://meli.la/1n3zGSv', shopee: 'https://s.shopee.com.br/5VXsyoqJiG', aliexpress: 'https://s.click.aliexpress.com/e/_c3AGHrAa' },
  'violoncelo-4-4-barroco-setup-historico': { mercado_livre: 'https://meli.la/1EGnoXh', aliexpress: 'https://s.click.aliexpress.com/e/_c3rRdkdk' },
  'violoncelo-4-4-eletroacustico-hibrido-profissional': { mercado_livre: 'https://meli.la/2iUnP19', aliexpress: 'https://s.click.aliexpress.com/e/_c3QEtRhY' },
  'violoncelo-4-4-iniciante-estudante': { mercado_livre: 'https://meli.la/2a2YV45', aliexpress: 'https://s.click.aliexpress.com/e/_c4FsHQQW' },
  'violoncelo-4-4-intermediario-madeira-envelhecida': { mercado_livre: 'https://meli.la/1aXyfh3', aliexpress: 'https://s.click.aliexpress.com/e/_c3iBlB4O' },
  'violoncelo-4-4-luthier-artesanal-brasileiro': { mercado_livre: 'https://meli.la/1RpDJEF', aliexpress: 'https://s.click.aliexpress.com/e/_c4q3Wzjk' },
  'violoncelo-4-4-madeira-macica-estudante': { mercado_livre: 'https://meli.la/2687QXs', aliexpress: 'https://s.click.aliexpress.com/e/_c3QRIgJC' },
  'violoncelo-4-4-master-europeu-luthier': { mercado_livre: 'https://meli.la/2DRrxRe', aliexpress: 'https://s.click.aliexpress.com/e/_c3yRyeDc' },
  'violoncelo-4-4-profissional-verniz-a-oleo': { mercado_livre: 'https://meli.la/2JycBjY', aliexpress: 'https://s.click.aliexpress.com/e/_c4FwXf78' },
  'wood-violins-bridge-aquila-pro': { aliexpress: 'https://s.click.aliexpress.com/e/_c4rgn2Js' },
  'yamaha-silent-ysv-104': { aliexpress: 'https://s.click.aliexpress.com/e/_c3wh27Xy' },
  'yamaha-yev-104-yev-105': { aliexpress: 'https://s.click.aliexpress.com/e/_c3B3aFGq' },
};

const STORE_ORDER: readonly StoreKey[] = ['amazon', 'mercado_livre', 'shopee', 'ebay', 'aliexpress'];

const STORE_LABELS: Record<StoreKey, string> = {
  amazon: 'Amazon Brasil',
  mercado_livre: 'Mercado Livre',
  shopee: 'Shopee Brasil',
  ebay: 'eBay',
  aliexpress: 'AliExpress',
};

export function slugifyForMercadoLivre(term: string): string {
  return term
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function isAliExpressAffiliate(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes('s.click.aliexpress.com/') ||
    lower.includes('a.aliexpress.com/')
  );
}

export function resolveAliExpressWarningBadge(input: { name: string; searchTerm?: string; category?: string }): string | undefined {
  const text = `${input.name} ${input.searchTerm ?? ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  const counterfeitRiskBrandRe =
    /\b(?:pirastro|thomastik|dominant|evah pirazzi|obligato|perpetual|passione|eudoxa|oliv|tonica|vision|peter infeld|rondo|dynamo|spirocore|larsen|il cannone|magnacore|warchal|d['’]?addario|helicore|kaplan|prelude|pro-arte|pro arte|zyex|corelli|savarez|jargar|hill|goldbrokat|lenzner|dogal|prim|pyramid|bernardel|cecilia|andrea|jade|melos|liebenzeller|kolstein|pop['’]?s|carlsson|nyman|guillaume|millant-deroux|millant deroux|leatherwood|hidersine|aubert|despiau|milo stamm|teller|kun|bonmusica|korfkerrest|mach one|bam|musafia|gewa|codabow|arcus|dorfler|fishman|lr baggs|realist)\b/i;
  return counterfeitRiskBrandRe.test(text) ? 'Risco: falsificação' : undefined;
}

export function buildAliExpressSearchUrl(searchTerm: string, name?: string): string {
  let normalizedText = (searchTerm.trim() || (name ?? '').trim())
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

  const isMultiInstrument = /\b(violino|viola|violoncelo|cello)\b/.test(normalizedText);
  if (/\b(contrabaixo|double\s*bass|upright\s*bass)\b/.test(normalizedText) && !isMultiInstrument) {
    const rest = normalizedText
      .replace(/\b(?:contrabaixo|acustico|double|upright|bass)\b/g, ' ')
      .replace(/\b(?:3\/4|3-4)\b/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    normalizedText = `upright double bass 3/4 ${rest}`.trim();
  }

  const slug = normalizedText
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `https://pt.aliexpress.com/w/wholesale-${slug}.html`;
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
  const matchingGeneratedEntries = generatedCandidateKeys
    .filter((candidate, index, keys) => candidate && keys.indexOf(candidate) === index)
    .map((candidate) => GENERATED_AFFILIATE_SHORTLINKS[candidate])
    .filter((entry): entry is NonNullable<typeof entry> => entry !== undefined);
  const generatedLinks =
    matchingGeneratedEntries.length > 0
      ? {
          mercado_livre: matchingGeneratedEntries.find((e) => e.mercado_livre)?.mercado_livre,
          shopee: matchingGeneratedEntries.find((e) => e.shopee)?.shopee,
          aliexpress: matchingGeneratedEntries.find((e) => e.aliexpress)?.aliexpress,
        }
      : null;
  const shopeeSubId = (slugifyForMercadoLivre(input.slug || safeSearch) || 'portalnkl').slice(0, 40);
  const customId = encodeURIComponent((input.slug || safeSearch).slice(0, 40));
  const warningBadge = resolveAliExpressWarningBadge({ name: input.name, searchTerm: safeSearch, category: input.category });
  const withBadge = (link: Omit<MusicStoreLink, 'warningBadge'>): MusicStoreLink => warningBadge ? { ...link, warningBadge } : link;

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
    aliexpress: (() => {
      const candidate = cleanUrl(existing?.aliexpress);
      if (candidate && isAliExpressAffiliate(candidate)) return withBadge({ store: 'aliexpress', label: STORE_LABELS.aliexpress, url: candidate, isDirectAffiliate: true });
      const pdfCandidate = cleanUrl(pdfLinks?.aliexpress);
      if (pdfCandidate && isAliExpressAffiliate(pdfCandidate)) return withBadge({ store: 'aliexpress', label: STORE_LABELS.aliexpress, url: pdfCandidate, isDirectAffiliate: true });
      const generatedCandidate = cleanUrl(generatedLinks?.aliexpress);
      if (generatedCandidate && isAliExpressAffiliate(generatedCandidate)) return withBadge({ store: 'aliexpress', label: STORE_LABELS.aliexpress, url: generatedCandidate, isDirectAffiliate: true });
      return withBadge({ store: 'aliexpress', label: STORE_LABELS.aliexpress, url: buildAliExpressSearchUrl(safeSearch, input.name), isDirectAffiliate: false });
    })(),
  };

  return STORE_ORDER.map((store) => resolved[store]);
}
