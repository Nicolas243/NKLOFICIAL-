---
id: decisionsLog
tags: [adr, decisoes, descartes, historico]
links: [projectBrief, techContext, systemPatterns, activeContext]
updated: 2026-12-18
---

# Decisions Log - ADRs Concisos

Formato fixo de 3 linhas por entrada: Decisao / Motivo / Descartado. Entradas mais
recentes no topo. Contexto: [[systemPatterns]], [[techContext]], [[projectBrief]].

## ADR-051 (2026-12-24) AliExpress 5a loja com 538 shortlinks oficiais e alerta de falsificacao
- Decisao: expandir `StoreKey`/UI/PDF para 5 lojas incluindo `aliexpress`, gerar `538/538` shortlinks `s.click.aliexpress.com/e/...` via endpoint oficial Batch CSV do AliExpress Portals (`trackingId=default`, `shipTo=BR`, max 150/lote), fazer merge multi-chave em `buildMusicFourStoreLinks`, desambiguar contrabaixo somente quando nao for item multi-instrumento (`upright double bass 3/4`) e exibir pill flutuante `Risco: falsificação` apenas em marcas europeias/americanas via `resolveAliExpressWarningBadge`.
- Motivo: monetizar buscas internacionais com links oficiais rastreados sem quebrar a linha unica das 5 lojas no desktop (`ySpread=0`), proteger o usuario contra pirataria de marcas caras e evitar baixo eletrico nos resultados de contrabaixo acustico.
- Descartado: usar deep-link nao suportado pelo painel, manter `.find()` que parava em entrada AliExpress-only descartando `meli.la/`, ou exibir alerta generico em marcas honestas chinesas/nacionais (`Alice`, `FOM`, `Spalla`, `Orquezz`).

## ADR-050 (2026-12-24) Votos comunitarios e sugestoes musicais
- Decisao: persistir votos por usuario/item, agregar coordenadas na leitura, aceitar sugestoes autenticadas ou anonimas pelo servidor e moderar status somente com role admin; criar policies RLS restritivas na migration `0062`.
- Motivo: habilitar contribuicoes comunitarias sem tornar votos editaveis por terceiros e manter moderacao e dados agregados no backend existente.
- Descartado: gravar votos no navegador como fonte canonica, permitir escrita anonima de votos ou executar a migration remota nesta entrega.

## ADR-050 (2026-12-24) Sound Chart v3 — 12 abas, zoom real por layout, `?v=4`, votos/sugestoes e taxonomia real
- Decisao: expandir para 12 abas (`surdinas`, `estandartes`, `espigoes`), corrigir taxonomia real (breus BR incl. Sieg/Pierre Guillaume, Despiau A-D/Ecolier, Aubert sem N7, Teller/Bausch 1-3*, Barsa 5 niveis, Milo Stamm 3 niveis, 8 cases contrabaixo), trocar CSS `scale(zoom)` por dimensionamento real (`CANVAS*zoom`, `TILE*zoom`, `?v=4`), remover D-pad/tela cheia, tornar lista tabela ordenavel e criar migration `0062` (`music_chart_position_votes`, `music_item_suggestions`).
- Motivo: eliminar imagens borradas no zoom e cache `immutable` de 1 ano entre localhost/prod, refletir taxonomia real da luteria, garantir 4 lojas acima da dobra e habilitar curadoria colaborativa autenticada.
- Descartado: manter `transform: scale()` no container pai, fotos genericas/placeholder em cavaletes/breus ou aplicar migration `0062`/deploy sem aprovacao explicita.

## ADR-049 (2026-12-24) 9a aba Acessorios, expansao Cello (45), notas Espaleiras e guard Preview /comparar
- Decisao: adicionar `'acessorios'` (`ACCESSORY_CHART_ITEMS`, 30 itens), +24 jogos reais de violoncelo (substituindo Giannini/NIG inexistentes por Orquezz Semi Pro e Dominante Orchestral), `communityScore` explicito nas 18 espaleiras, 54 novos shortlinks `meli.la/` (`437` chaves) e `if (!process.env.DATABASE_URL) return [];` em `/comparar/[comparison]/page.tsx`.
- Motivo: fechar todas as pendencias dos `/btw` musicais com 100% de fotos reais e afiliados diretos (`0` Busca direta) e impedir falha do Vercel Preview sem `DATABASE_URL`.
- Descartado: manter Giannini/NIG sem linha regular de violoncelo no Brasil, depender de score hash automatico nas espaleiras ou inventar URLs `meli.la/`.

## ADR-048 (2026-12-24) Fusao dos 95 shortlinks reais e coordenadas dos tipos superiores
- Decisao: mesclar as 95 entradas verificadas em `GENERATED_AFFILIATE_SHORTLINKS` em ordem alfabetica, preservar todas as entradas existentes/Shopee e corrigir somente `tipo-barroco-historico` para `x=11,y=91` e `tipo-oficina-master` para `x=55,y=92`.
- Motivo: fechar a cobertura oficial Mercado Livre sem inventar URLs, eliminar duplicidades e manter separacao horizontal >=14 entre os niveis superiores do mapa.
- Descartado: recalcular ou mover outros tiles, substituir links ausentes por busca direta ou criar URLs `meli.la/` locais.

## ADR-047 (2026-12-23) Monetização dos fallbacks e lookup preciso por tipo de instrumento
- Decisao: substituir o fallback Shopee cru pelo redirect oficial universal com sub_id saneado e manter cinco candidatos determinísticos para shortlinks Mercado Livre; limitar a expansão acústica a `instrument === contrabaixo` e gerar templates por tipo e instrumento.
- Motivo: eliminar busca direta não rastreada, preservar links oficiais existentes e impedir que itens como tipos de instrumento ou equipamentos herdem `contrabaixo acustico 3/4` apenas por `instruments` multi-instrumento.
- Descartado: fabricar URLs `meli.la/`, marcar `lista.mercadolivre.com.br` como afiliado direto ou usar nomes completos dos itens como substitutos dos templates curados.

## ADR-046 (2026-12-23) `chartLabel` em `Tipos de Instrumento`, Valorização `Autor BR`, Tiles `72px` e Packs Frontais de Cello
- Decisao: adicionar `chartLabel` exclusivamente aos 15 `INSTRUMENT_TYPE_CHART_SEEDS` (`Finalizado`, `Híbrido`, `Autor BR`, `Autor Estrangeiro`, etc.), exibir abaixo do tile só na aba `tipos-instrumento` com folga AABB extra, incluir guia editorial de evolução destacando a luteria brasileira, ampliar `TILE_SIZE` para `72px` (`TILE_GAP=8`, `CANVAS_W=1640`) e substituir 4 capas de violoncelo (`larsen-magnacore`, `pirastro-perpetual`, `larsen-soloist-cello`, `larsen-sovereign`) por fotos frontais limpas `320x320` `.webp`.
- Motivo: melhorar identificação imediata entre categorias visualmente parecidas em `Tipos de Instrumento`, combater o preconceito contra luthiers brasileiros no mercado nacional, ampliar legibilidade real (+24%) no desktop sem sobreposição e eliminar capas inclinadas/com marca d'água no violoncelo.
- Descartado: exibir texto abaixo das miniaturas nos mapas de cordas/acessórios, usar termo ambíguo `Silent` ou `Acabado`, ou aumentar o canvas junto com o tile (anularia o ganho visual de +24%).

## ADR-046 (2026-12-23) Legenda `Nome` Única (Padrão ON) + Painel `Legendas` Ancorado no Mapa e Deploy
- Decisao: criar `buildUniqueCompactTileNames(items, tab)` removendo categoria/instrumento redundante com desambiguação automática por unicidade, ativar `showNameBadge = true` por padrão abaixo de cada tile (`MIN_AXIS_SEP_Y = TILE_SIZE + 28`, `CANVAS_H = 1180`) e fixar o card `Legendas` aberto no canto superior direito da viewport no desktop (`useEffect >= 1024px`, minimizável) contendo os 4 checkboxes (`Nome`, `Preço médio`, `Nível`, `Nota`).
- Motivo: tornar cada produto imediatamente legível no gráfico sem poluir com prefixos óbvios (como `"Breu "` dentro de Breus) e deixar visível desde o primeiro acesso que o usuário pode ligar/desligar cada legenda.
- Descartado: manter `Legendas` escondido atrás de um botão na barra superior ou exibir nomes brutos com duplicatas/prefixos longos.

## ADR-045 (2026-12-23) Sound Chart v2 via Copilot CLI: Assets `320x320` Trim, Deriva Infinita e `priceByInstrument`
- Decisao: delegar a execução pesada ao GitHub Copilot CLI (`tools/copilot-worker.ts` + `docs/HANDOFF-SOUND-CHART-V2.md`), adotar diretório `public/images/music-chart/320/` com `trim` sem margem branca e fundo `#ffffff`, trocar parallax direto do mouse por deriva contínua infinita em loop, compactar lojas em 1 linha (`CompactStoreRow`), expandir breus (`48`), viola barata (`38`), espaleiras (`18`) e arcos (`19`) com separação Maçaranduba/Pau-Brasil/híbrido/elite e introduzir `priceByInstrument` + `resolveItemPriceRange` para preços reais de contrabaixo acústico 3/4.
- Motivo: economizar cota principal do Antigravity (~7%), eliminar bordas/imagens embaçadas, evitar tontura do parallax seguindo o mouse, remover ruído de baixo elétrico e impedir que `tipos-instrumento` exiba faixas irreais para contrabaixo/cello/viola.
- Descartado: manter timeout rígido de 3 min do MCP para refatorações grandes, misturar Maçaranduba e Pau-Brasil no mesmo card ou manter margem branca interna nos tiles.

## ADR-044 (2026-12-23) Overhaul do Sound Chart: AABB 0% Overlap, Fullscreen Portal, Packs WebP 100% e Quadrante Brilhante+Complexo
- Decisao: remover `contrabaixo-equipamentos` (integrando itens úteis em `cavaletes`/`arcos`), ampliar canvas para `1640x1080` com tiles `58px` (`TILE_GAP=14px`) e separação AABB preservando quadrantes, montar tela cheia via `createPortal(..., document.body)` (`z-[300]`), adicionar botão `Legendas` (Preço médio/Nível/Nota) na toolbar, filtrar avulsas redundantes apenas em `parseViolinCatalogToChartItems` (`/catalogo` intacto), calibrar `Brilhante e Complexo` em todos os 5 instrumentos e mapear 54 novas capas `.webp` em `STRING_PACK_IMAGE_RULES` sem trava por instrumento.
- Motivo: eliminar sobreposição múltipla de tiles, escapar do `isolate` de `<main>` que colocava `<Header />` sobre a tela cheia, zerar envelopes genéricos (de 113 para 0), corrigir a ausência de cordas brilhantes e complexas causada pelo `F:` do banco confundir projeção com foco e manter `Legendas` fora da área das miniaturas no zoom mobile.
- Descartado: manter `fixed z-[100]` dentro de `<main>`, manter repulsão circular permissiva (`MIN_CENTER_DIST=40`), exibir 4 variantes redundantes de `Hill E` ou filtrar cordas no banco/catálogo `/catalogo`.

## ADR-043 (2026-12-23) Restauração do Parallax Colmeia Original (`AntigoNKL/script.js`)
- Decisao: substituir as 3 camadas SVG estáticas em `src/components/parallax-background.tsx` (`surface === 'music'`) pela implementação fiel ao `AntigoNKL/script.js`: 2 camadas colmeia idênticas geradas em `useEffect` (40 nomes de luthiers/instrumentos + 17 símbolos musicais, 75%/25%) com `mousemove * 0.4` e `scroll * 1.55 % layerHeight`.
- Motivo: alinhar 100% à identidade visual original pedida pelo usuário (nomes de luthiers/instrumentos e símbolos reagindo ao mouse e ao scroll), evitando mismatch de hidratação SSR e sem bloquear animação pelo `reduced-motion` passivo do Windows.
- Descartado: manter as camadas SVG de pentagramas/notas estáticas que só reagiam ao scroll.

## ADR-042 (2026-12-23) Reset de Formulários em `@layer base` (Tailwind v4) e Flyouts de 2º Nível no Header Musical
- Decisao: mover `button, input, select, textarea { font: inherit; }` para `@layer base` em `src/app/globals.css` e reestruturar `header.tsx` com `Portal` + `NKL.png` (sem texto `"NKL"`), `Violino` sem caixa/borda azul, classe única `MUSIC_HEADER_TEXT_CLS` para todos os itens top-level, flyouts de 2º nível por instrumento em `Cordas`/`Gráficos`/`Encontre um...` (sem `overflow` no painel pai e abrindo à esquerda quando `alignRight`) e `Importação (Método NKL)` em `Luteria`.
- Motivo: no Tailwind v4, regras fora de `@layer` sobrescrevem `@layer utilities`, o que fazia `<button>` ignorar `text-[12px]`/`xl:text-[13px]` (ficando em `17px`) enquanto `Home`/`Contatos` (`<a>`) ficavam em `11px`; e os flyouts eliminam listas gigantes no 1º nível.
- Descartado: forçar `!important` nos botões do cabeçalho ou achatar todos os instrumentos em um único dropdown longo.

## ADR-041 (2026-12-23) `Tipos de Instrumento` (15 Níveis), Violino Elétrico em Acessórios e Contagens Dinâmicas
- Decisao: evoluir a aba `tipos-violino` para `tipos-instrumento` com 15 categorias em ordem crescente de construção/qualidade (mantendo alias `?tab=tipos-violino` e `VIOLIN_TYPE_CHART_ITEMS`), propagar `violino-eletrico` automaticamente via `expandCompatibleInstruments` em `breus`, `cavaletes`, `espaleiras`, `queixeiras`, `arcos` e `estojos` compatíveis com violino, e calcular `tabCounts` em `sound-chart-studio.tsx` sempre pelo `activeInstrument` (com guarda `lastSeenUrlRef` contra reversão por lag do `useSearchParams()`).
- Motivo: evitar repetir tabelas por instrumento, dar transparência real contra armadilhas ("caro de fábrica", etiqueta antiga e acabamento "no branco"), tornar as contagens úteis para quem escolheu um instrumento específico e eliminar o atraso de 1 clique causado por `history.replaceState` + `useSearchParams()`.
- Descartado: duplicar manualmente `'violino-eletrico'` em centenas de seeds ou manter `tipos-violino` restrito apenas a violino.

## ADR-040 (2026-12-23) Instrumento Musical Global via `localStorage` + URL e Botão `Instalar` por Prompt Nativo
- Decisao: centralizar o instrumento musical ativo em `src/lib/music-instrument-context.ts` + `useSelectedMusicInstrument()` (`useSyncExternalStore` + `localStorage` + evento customizado), propagando `?instrument=`/`?categoria=` a partir de `header.tsx` e `home-menu-fallback.tsx` para `/guia-de-cordas`, diretórios (`/professores`, `/luthiers`, `/lojas`), `/recomendados`, `/musica/diagnostico`, `/musica/ferramentas` e `/catalogo`, e ocultar `PwaInstallButton` no cabeçalho via `shouldShowHeaderInstallButton` quando não há prompt nativo no Chromium ou após instalação/intenção.
- Motivo: evitar que `Header` use `useSearchParams()` (quebraria prerender estático), garantir experiência contínua ao trocar de instrumento no cabeçalho, manter altura idêntica (`h-11`) com `ThemeToggle` visível em `1024px`–`1280px` e impedir botão `Instalar` redundante para quem já baixou o app.
- Descartado: manter texto `"Portal NKL"` ao lado de `NKL.png`, exibir botão `Instalar` fixo por fallback no Chromium sem `beforeinstallprompt` ou usar emoji `🔔` no lugar de caixa `h-11 w-11`.

## ADR-039 (2026-12-23) Servidor MCP Local `portal-nkl-copilot` via Copilot CLI (`spawn` + Bypass de MCPs)
- Decisao: expor o GitHub Copilot CLI local (`copilot.exe` v1.0.129) como servidor MCP stdio (`tools/copilot-mcp.ts` + `tools/copilot-worker.ts`) registrado em `tools/ide-mcp-manifest.json`, oferecendo `ask_copilot` (`readonly`), `delegate_to_copilot` (`edit` com guardas anti-destrutivos) e `copilot_status` (ACP), desabilitando MCPs lentos e `portal-nkl-copilot` (anti-recursão) em toda invocação.
- Motivo: integrar o Copilot autenticado diretamente ao Antigravity/VS Code/Cursor com latência ~8s (vs ~28s carregando MCPs externos) e manter um worker CLI (`npm run copilot:worker`) utilizável imediatamente sem reiniciar a IDE.
- Descartado: rotear GitHub Copilot pelo 9router (latência alta) ou executar prompts com `shell: true` no Windows.

## ADR-038 (2026-12-21) Currículos Reais (28 Aulas IA + 900 Lições Únicas de Idiomas), JumpTask por Hora e Outreach 06:00 Local
- Decisao: substituir conteúdo raso/placeholder em todos os cursos pagos por currículos autorais verificados (28 aulas interativas em `ai-course.ts` + 32 prompts em `ai-prompts.ts` + 9 arquivos `scripts/language-ebooks-data/*.mjs` validados com trava automática `>= 490/500` frases únicas, 0 hacks numéricos, 4 diálogos e 3 templates nativos), recalibrar `jumptask` pela taxa horária real (`US$ 2 a US$ 3,60/hora ±`, nota `7.0`), espelhar CTAs no modal/`[slug]` e agendar `20` e-mails comerciais via Resend `scheduled_at` às `06:00` no fuso local de cada empresa.
- Motivo: eliminar risco de suporte/reembolso nos cursos pagos (e o bug que escondia 9 dos 10 idiomas em `/app/pacote-idiomas-ia`), reduzir quickbacks do Clarity em `/programas/jumptask` mantendo transparência editorial e aumentar taxa de resposta B2B no Lote 2 e follow-ups.
- Descartado: manter PDFs de idiomas com 5 frases repetidas `(21)`, manter selo `Melhor para Começar` em microtarefa de `US$ 0,20` ou disparar outreach frio de madrugada no fuso dos destinatários.

## ADR-037 (2026-12-18) Suporte a `{subid}` em Path na URL de Afiliados (`blogging-v2` Voissy)
- Decisao: estender `buildPartnerOutboundUrl` (`src/lib/partner-commercial.ts`) para substituir `{subid}` / `%7Bsubid%7D` diretamente no path da URL (com fallback para `nkl_catalogo` em hubs secundários) antes de aplicar query string `?subid=`, e migrar a Voissy (`0055`) para `https://voissy.com/blogging-v2/6B2160B2C8ACA/{subid}/pt_BR`.
- Motivo: o diretor da Voissy validou que a plataforma só registra o SubID quando embutido no path `blogging-v2/.../{subid}/pt_BR`, ignorando query string `?subid=` no tracking por pagina.
- Descartado: criar 4 registros separados da Voissy no banco ou sobrescrever links manualmente fora da camada centralizada `placement_subids`.

## ADR-036 (2026-12-18) Tuning Postgres `:5432` com `postgres.js` + Hubs e Fichas em Edge SSG/ISR (`1h`)
- Decisao: manter Supabase Session Pooler `:5432` em `src/db/index.ts` com `idle_timeout: 5`, `fetch_types: false`, `connect_timeout: 15` e `max_lifetime: 300`, converter os 8 hubs `/programas/*` restantes de `force-dynamic` para ISR `revalidate = 3600` (ordenacao comercial `comparePartnerProgramRelevance`), e ativar `generateStaticParams` com 2 slugs flagship (`voissy`, `jumptask`) + ISR sob demanda em `/programas/[slug]`.
- Motivo: benchmark ao vivo provou que o pipelining de queries concorrentes do driver `postgres.js` falha (`57014 statement timeout`) contra o Supavisor Transaction Pooler `:6543` e que gerar todos os 65 slugs no build satura os 11 workers estaticos; ja mover os 8 hubs e fichas visitadas para cache de borda (`1h`) elimina na origem os 30 grupos de erro `CONNECT_TIMEOUT` registrados na Vercel e preserva build rapido (`4.7s` para 154 paginas).
- Descartado: forcar porta `:6543` com `postgres.js`, pre-renderizar 65 slugs em `generateStaticParams` ou manter os 8 hubs em `force-dynamic`.

## ADR-035 (2026-12-18) Selo NKL Aprova Prioritario, Contagem Dinamica e Economia Vercel
- Decisao: substituir selo de teste da Voissy por `NKL Aprova` com prioridade de exibicao acima da nota (`getCommercialSpotlightTier` em `partner-program-sorting.ts`), estimativa mensal (`R$ 50 a R$ 200/mes`) e bonus como tag normal, centralizar contagem de oportunidades em `getPublishedPartnerProgramCount` (`unstable_cache` + `revalidateTag('partner-programs')`), e cortar invocacoes na Vercel evitando `supabase.auth.getUser()` em `proxy.ts` para rotas publicas sem cookie `sb-*`, elevando ISR para `3600s` e `minimumCacheTTL` para 30 dias.
- Motivo: dar visibilidade comercial justa a parceiros pagantes/piloto, evitar defasagem manual de numeros como "57 formas" ao adicionar ou pausar plataformas e manter o projeto dentro da cota gratuita da Vercel mesmo com aumento de trafego organico e crawlers.
- Descartado: manter contagens fixas no codigo, rodar checagem de sessao Supabase em todo acesso anonimo ou deixar bots/crawlers revalidarem paginas a cada 5 minutos.

## ADR-034 (2026-12-18) Parcerias Comerciais, Rastreamento de Cliques com SubID e Piloto Voissy
- Decisao: estender `partner_programs` com `commercial_status`, metadados de comissao/piloto e mapa `placement_subids`, criar `partner_program_clicks` (RLS restritiva) com beacon `POST /api/programs/click` + redirector `GET /api/programs/go/[slug]`, expor gestao comercial/metricas em `/programas/admin` + `/admin`, e migrar `/programas/[slug]` e hubs para ISR `revalidate = 300` com lazy-loading e `useDeferredValue` no catalogo.
- Motivo: separar visualmente empresas com acordo/piloto vs catalogadas, comparar conversao da Voissy (`+1.200 pts`, `EUR 0,60/DOI`) entre Pesquisas Remuneradas (`nkl_pesquisas`) e Trilha de Iniciantes (`nkl_iniciantes`) sem ferir LGPD nem perder cliques, e atacar os gargalos de LCP/INP e "a melhorar" apontados no Clarity em `/programas` e `/programas/jumptask`.
- Descartado: duplicar registros por posicionamento, acoplar PII/IP bruto nos logs de clique ou manter rotas de ficha e hub em `force-dynamic` sem cache.

## ADR-033 (2026-12-01) Combão Único em Todo o Portal, Timer Real 30min (2x + Segunda Chance) e Expansão para 10 Idiomas
- Decisao: concentrar todas as ofertas B2C (`/guias/*`, `/ia/oferta`, `/ofertas/[slug]/checkout`, Bússola) no componente unificado `GuidePageOffer` (mantendo CTAs/ângulos distintos por página para testes), adicionar timer real de 30 minutos (`src/lib/offer-timer.ts`) que dobra os valores na UI e no Stripe (`priceMultiplier: 2` -> `R$ 78` / `R$ 38/mês` / `R$ 198/ano`) ao expirar com segunda chance probabilística (`40%`, 15 min) no retorno, e expandir o hub de idiomas para 10 trilhas completas adicionando Russo, Japonês, Coreano e Árabe.
- Motivo: eliminar fragmentação comercial entre produtos avulsos de baixa conversão, criar urgência real verificável no checkout sem timer falso que reseta no F5 e entregar um ativo completo de 10 idiomas no Clube NKL.
- Descartado: manter preços independentes de R$ 27/47/247/297/397 em páginas paralelas ou usar timer fake que zera a cada reload.

## ADR-032 (2026-12-01) Oferta Única Clube NKL em 3 Níveis (`R$ 39` / `R$ 19/mês` / `R$ 99/ano`) + Entitlements Automáticos
- Decisao: unificar `/guias/renda-extra` em 1 única oferta baseada no mecanismo de 3 passos (Trilha validada + Guia de IA + Idioma aplicado) com 3 níveis acessíveis (`Kit Início Rápido` `R$ 39` único + seletor `selectedLanguage`, `Clube NKL Renda Extra` `R$ 19/mês` e `Passe Anual Clube NKL` `R$ 99/ano`), adicionando `billingInterval: 'month' | 'year'` no endpoint `create-guide-subscription` e concedendo/revogando `user_entitlements` automaticamente no `processGuideSubscription` (`webhook.ts`).
- Motivo: concentrar conversão em uma oferta clara de ticket acessível com recorrência forte (`R$ 19/mês`) e âncora anual realista (`R$ 99/ano` = `R$ 8,25/mês`), garantindo que assinantes logados recebam imediatamente no portal todos os módulos prometidos (Renda Extra, IA, Idiomas e Bússola IA no anual).
- Descartado: manter âncora alta de `R$ 247` desconectada do público de renda extra ou cobrar `R$ 99/mês` sem entrega de consultoria individual.

## ADR-031 (2026-11-28) Cursos Hotmart Extensíveis, RouteProgressBar sem Intersticial e Saneamento do Catálogo (62 Oportunidades)
- Decisao: centralizar cursos recomendados em `src/lib/partner-program-courses.ts` (botão `Melhor curso disto` ao lado de `Ver vídeo`, iniciado com `trafego-pago-negocios-locais` -> Hotmart), adotar `RouteProgressBar` global (`3px` no topo) para feedback instantâneo entre páginas em vez de página intermediária de redirecionamento, publicar `public/.well-known/brave-rewards-verification.txt` intacto, remover `repocket` (substituído por `grass` em `honeygain-vs-grass`) e expandir o catálogo com `babel-audio`, `grass` e 4 oportunidades validadas dos salvos do Instagram.
- Motivo: preservar taxa de clique e velocidade percebida nos replays (uma página intermediária aumentaria latência e abandono), garantir integridade de links de afiliado sem inventar URLs da Hotmart e manter o catálogo confiável e atualizado.
- Descartado: criar página intermediária/splash entre sites externos ou fabricar links de afiliado Hotmart sem afiliação ativa da conta do usuário.

## ADR-030 (2026-11-28) Overhaul CRO / UX: 3 Preços Unificados, Mini-Quiz Bússola IA via 9router e Catálogo 57/57
- Decisao: unificar `/guias/renda-extra` em um único checkout focado em `R$ 19/mês` entre 3 opções claras; converter `/ofertas/bussola-negocios` em funil aspiracional com mini-quiz de 3 perguntas antes dos preços e diagnóstico completo via `9router` (`NKL-OPERARIOS`, timeout `10s`, allowlist de negócios do Supabase e fallback estruturado offline) mantendo `pwaBrandName: 'Bússola de Negócios'`; ampliar `/programas` para exibir todos os 57 itens na página 1 (`PROGRAMS_PER_PAGE = 60` + `contentVisibility: 'auto'`), alinhar os 5 botões do modal em linha única (`h-11` + `max-w-4xl`), padronizar listas arrastáveis multi-projeto em PT-BR (`<= 7` palavras) e ligar idiomas estrangeiros a `/idiomas`.
- Motivo: eliminar fadiga de escolha e abandono precoce observados em PostHog/Clarity (preço exibido antes do valor percebido na Bússola, formulários redundantes nos guias, baixa transição para página 2 em `/programas` e bloqueio de idioma/confusão no card da Micro1).
- Descartado: manter paginação em 12 cards na página 1 de `/programas`, exibir `Projeto em destaque` em inglês na vitrine principal ou depender exclusivamente de API de IA online sem fallback seguro em produção.

## ADR-029 (2026-11-27) Pipeline NotebookLM (15 Pacotes), NKL Social Publisher Multiplataforma & Kits Ampla Distribuição do Livro
- Decisao: construir `scripts/notebooklm/*` gerando `15` pacotes (`source.md`, prompts, manifestos, `30` capas `16:9`/`9:16`, `.srt`, batch `notebooklm-py`) + suporte condicional a `videoEmbedUrl`/`audioUrl` em `/ia/curso/[moduleSlug]`; construir `tools/social-publisher/*` com `12` adaptadores oficiais/bridge (incluindo Bluesky AT Protocol, Threads, Mastodon, X, YouTube, TikTok, IG/FB, Postiz e Webhook), integração 9router (`NKL-OPERARIOS`) + estúdio `/admin/publicador`; e gerar `5` kits de distribuição do livro (`UICLAP`, `Clube de Autores` `16x23cm`, `Google Play Livros`, `Draft2Digital`, venda direta) via `scripts/amazon-book/multiplatform-export.ts` respeitando a regra de exclusividade digital do KDP Select.
- Motivo: maximizar a execução autônoma local de ativos multimídia, automação editorial segura (sem scraping nem exposição de segredos) e capilaridade comercial do livro impresso e digital além da Amazon.
- Descartado: automatizar login Google/Instagram/TikTok via scraping ou violar a cláusula de exclusividade digital de 90 dias do KDP Select em lojas concorrentes sem aviso explícito.

## ADR-028 (2026-11-27) Arquitetura GEO + SEO Técnico, IndexNow, `/llms.txt`, Comparativos Curados & Topical Authority Original
- Decisao: implantar IndexNow (`public/a7f4c92e1b8d40539e6c1a2f8b4d7e03.txt` + `seo:indexnow`), `/llms.txt` e `/llms-full.txt` (`revalidate = 3600`), allowlist explícita de bots de IA em `robots.ts`, `lastmod` real no `sitemap.ts`, Schema.org `@graph` conectado por `@id` (`Dataset`/`Person`/`Product`), `/metodologia`, `<BlufSummary />`, `<CatalogStatsBox />`, tabelas HTML semânticas SSR e 22 comparativos programáticos (`/programas/comparar/*` e `/comparar/*`), além de mapear lacunas tópicas internamente em `docs/SEO-TOPICAL-MAP.md` com respostas originais nas páginas pilares.
- Motivo: maximizar legibilidade e citações em Google AI Overviews, ChatGPT Search, Perplexity, Claude e Gemini com fatos verificáveis no PostgreSQL, mantendo conformidade estrita com as Spam Policies do Google contra conteúdo raspado/duplicado.
- Descartado: copiar resultados ou textos do Google para um arquivo público na raiz do site (risco alto de penalização por Scraped Content / direitos autorais) e manter `new Date()` dinâmico no `sitemap.ts`.

## ADR-027 (2026-11-27) ISR + Payload Enxuto em `/programas`, Scripts/WebGL em Idle, Auto-Scroll de Tags & `cancelPath` Universal na Stripe
- Decisao: converter `/programas` para ISR (`revalidate = 300`) enxugando os props de `IncomeWizard`/`ProgramCompare`, adiar `PortalHomeParallax` (`ssr: false` + `requestIdleCallback`) e terceiros em `PrivacyScripts` (`lazyOnload` + `requestIdleCallback`), rolar suavemente para `#programs-grid` ao selecionar tags de descoberta e enviar `window.location.pathname` como `cancelPath` em `AiOfferCheckout`, `GuideCheckoutButton` e `GuideSubscriptionButton`.
- Motivo: reduzir FCP/LCP/INP eliminando tripla serialização de 57 registros (606 KB) e trabalho síncrono de WebGL/terceiros na hidratação, eliminar rage clicks causados por tags que filtravam fora do viewport e assegurar 100% de retorno exato ao cancelar qualquer checkout Stripe.
- Descartado: manter `force-dynamic` por conta de query params opcionais ou manter scripts de terceiros/WebGL competindo na janela de LCP e INP.

## ADR-026 (2026-11-27) Gerador Modular Amazon KDP Flagship (EPUB 3.0 + Paperback 6x9" PDF + Capa Lombada Exata)
- Decisao: construir `scripts/amazon-book/*` + `scripts/build-amazon-book.ts` (`npm run amazon:book`) lendo os 57 programas e 18 modelos reais do Supabase para produzir simultaneamente EPUB 3.0 reflowable, capa `1600x2560` JPG, miolo Paperback `6x9"` de 174 páginas com margens espelhadas/caderno pautado e capa wrap PDF na espessura exata (`0.3918"`).
- Motivo: entregar livro pago substancialmente superior ao guia gratuito (`46.110` palavras no Kindle / `48.263` no físico) pronto para upload direto no painel da Amazon KDP sem edição manual posterior.
- Descartado: manter HTML simples único de 35 KB em `build-amazon-book.ts` ou exigir conversão/montagem manual de EPUB e lombada fora do projeto.

## ADR-025 (2026-11-26) Cloudflare Email Routing Live, Perfil Modular (`0052`), Bússola/Stripe Cancel URL & Alinhamento Não Monotônico em 6 Idiomas
- Decisao: ativar Cloudflare Email Routing (`MX`/`SPF`/DKIM) preservando Resend, aplicar `drizzle/0052_profile_modes.sql` (`music_profile_enabled`/`income_profile_enabled` + `birth_date`) com auto-ativação em ações musicais, isolar fallback Upstash em `/api/materials`, calcular `cancel_url` dinâmico via `resolveSafeCheckoutCancelUrl`, adotar `.ics` no Planner, inserir cards de venda a cada 4 oportunidades em `/programas` e refatorar `tokenizeBilingualExample` com `CJK_LEXICON` e seleção de spans disjuntos.
- Motivo: eliminar 502 em `/api/materials` e redirecionamento errado pós-cancelamento Stripe (`/ofertas/bussola-negocios/checkout` voltando para `/guias/renda-extra`), evitar ruído musical para contas de renda extra, remover travas de impressão HTML e corrigir desalinhamentos de cor em ordens sintáticas cruzadas nos 6 idiomas.
- Descartado: manter `/sugerir` sujeito a rate-limit Upstash indisponível, exigir modo musical fixo em `/perfil`, manter `(R$ 47)`/`R$ 39` antes do checkout ou parear palavras bilíngues estritamente da esquerda para a direita.

## ADR-024 (2026-11-26) Cutover Live Stripe `nkloficial` (`acct_1UcBBKI4kUNNokuF`) & Organização `.env.local`
- Decisao: consolidar `.env.local` em 9 seções com zero duplicidades ativas (preservando entradas antigas como `# LEGACY:`), adicionar `--write-env-local` ao `migrate-stripe-account.mjs`, desativar os 3 preços órfãos copiados sem `nickname` em `acct_1UcBBKI4kUNNokuF` e provisionar todos os 12 produtos / 33 preços, cupons e webhook oficial direto na conta Live `nkloficial` + Vercel Production.
- Motivo: chaves duplicadas no `.env.local` (como `CLINE_API_KEY` vazia e credenciais `Buymeacoffee`) causavam sobrescrita silenciosa, e o webhook secret Live recém-criado só é retornado pelo Stripe no momento da criação.
- Descartado: manter variáveis repetidas no `.env.local`, copiar `STRIPE_WEBHOOK_SECRET` antigo do `Buymeacoffee` ou deixar preços órfãos misturados no catálogo Live.

## ADR-023 (2026-11-26) 3 Faixas de Preço Universais + Provisionamento Idempotente de 12 Produtos / 33 Preços no Stripe
- Decisao: adicionar seleção completa de 3 opções em `ProductCheckoutClient` (IA `R$ 39/99/397`, Renda/Bússola `R$ 19/39/247`, Idiomas `R$ 27/47/297`), presets de 1/3/10 cotas em `AdCampaignForm` e plano anual `R$ 479/ano` em `/dashboard/luthier/planos` + `buildPremiumCheckoutParams`, além de expandir `scripts/migrate-stripe-account.mjs` para provisionar e verificar os 12 produtos e 33 preços BRL via `metadata.portal_catalog_key` e `metadata.portal_price_key`.
- Motivo: garantir que toda superfície comercial do portal aplique Decoy Pricing com checkout real funcionando em todas as faixas e que a virada da conta Live `nkloficial` crie o catálogo inteiro de forma reproduzível em 1 comando sem tocar em `Buymeacoffee` (`acct_1UZsOzQzOKRNmIif`).
- Descartado: manter checkouts avulsos de `/ofertas/[slug]/checkout`, anúncios ou planos luthier presos a 1–2 opções ou cadastrar manualmente dezenas de produtos/preços no painel da Stripe Live.

## ADR-022 (2026-11-26) Paridade DDL `0051` (Webhooks & Aulas), Correção de Entitlements e Teste E2E de Todos os Gateways
- Decisao: aplicar a migração aditiva idempotente `drizzle/0051_missing_webhook_and_booking_tables.sql` (restaurando `stripe_webhook_events`, `class_bookings`, `student_plan_enrollments`, `teacher_availability`, `teacher_reviews`, `entity_reports` e colunas de moderação em `business_directory`), normalizar sufixos `:essential`/`:vip` e os 5 idiomas em `resolveGuideProductSlug`, incluir `vip` no fallback `getStripeReference`, redirecionar automaticamente em `PremiumCheckoutButton` e evoluir `scripts/test-all-payments-stripe.mjs` para testar todos os 7 gateways ponta a ponta contra Sandbox `acct_1UbswFItNBn1daZu`.
- Motivo: auditoria E2E real revelou que o banco remoto não tinha `stripe_webhook_events` (quebrando `markEventProcessed` com `42P01`), nem `class_bookings`/colunas de moderação (quebrando `/lojas` e reservas), e que compras de outros idiomas sem `metadata.productSlug` recebiam entitlement incorreto de renda extra.
- Descartado: contornar tabelas ausentes apenas no script de teste, confirmar compras no cliente sem webhook assinado ou testar em chaves `sk_live_` antes da ativação final de produção.

## ADR-021 (2026-11-26) Alinhamento `/programas`, Hub `/idiomas`, Normalização `/anuncie`, Tradução Semântica, CTAs A/B & Atlas `/admin`
- Decisao: alinhar `PartnerProgramsBrowser` com `PROGRAMS_PER_PAGE = 12` (banner `Anuncie aqui` no índice `6`), padronizar cards de recursos NKL via `PORTAL_AREA_CARDS`, mover `<SaveProgramButton />` para baixo da nota, criar `/idiomas` como vitrine dos 6 idiomas e normalizar URLs/reconciliar Checkout no `/anuncie`; adaptar `PortalHomeParallax` para `variant="ecosystem"`, reescrever a Bússola para `negócio dos sonhos`, alinhar tradução cor-a-cor por conceito (`tokenizeBilingualExample`), adicionar `<AdaptiveCtaLink />` A/B (`bussola-cta`, `languages-hub-cta`, `ia-offer-cta`) e centralizar o Atlas Visual + Diretório de Entregáveis em `/admin` + `docs/CHECKLIST-MESTRE-NKL.md`.
- Motivo: eliminar card órfão e cortes no botão `"Acessar plataforma"`, destravar anunciantes antes do Stripe, unificar a identidade fluida sem invadir a área musical, corrigir contraste e sentido das cores no estudo de idiomas e dar visibilidade operacional completa a NKL_OFICIAL.
- Descartado: manter `/programas` com páginas ímpares e botões apertados, bloquear submit de anúncio por ausência de `https://`, colorir palavras por índice numérico isolado ou duplicar guias manuais espalhados em múltiplos arquivos.

## ADR-020 (2026-11-26) /sugerir Contextual, Proteção Stripe NKL, Funis 3 Opções e Telemetria Unificada
- Decisao: substituir o link fixo externo de "Sugerir site" por `/sugerir?area=...&origem=...` conectado a `submitPartnerSuggestion` e incluir o conversor do *Chinês Já* em `/blog/aprender/chines`; criar `scripts/migrate-stripe-account.mjs` com trava `assertLiveProductionSafety` antes de sincronizar produção; implantar 3 faixas de preço com entregáveis reais em Renda Extra, 6 Idiomas e IA na Prática (validados no servidor e webhook) e unificar GA4, PostHog, Clarity (tags/eventos + UTM), Vercel e KPIs digitais em `/admin`.
- Motivo: evitar mistura entre sugestões de idiomas e renda extra, impedir queda acidental do checkout live ao existir chave `sk_test_` (`acct_1UbswFItNBn1daZu`) em `.env.local`, ancorar percepção de valor sem entregas fictícias e medir todo o funil de ponta a ponta incluindo compras de convidados.
- Descartado: manter Google Form único de renda extra no header, subir chaves sandbox para Vercel Produção, criar bônus falsos no plano âncora ou manter tracking de `purchase` restrito a usuários logados e valores fixos.

## ADR-019 (2026-11-26) Webhook Stripe `2026-10-28.endive`, Checkout Email & Manifesto Stripe MCP
- Decisao: adicionar `extractStripeInvoiceSubscriptionId` em `webhook-helpers.ts` lendo `parent.subscription_details.subscription` antes de `invoice.subscription`, preservar e normalizar `email` em `processGuidePurchase`, sincronizar `businessDirectory.planType` em `processPremiumSubscription`, pre-preencher `customerEmail` em `buildGuidePurchaseCheckoutParams`, remover o sufixo duplicado `| E-book Portal NKL` em `language-ebook-preview.tsx` e incluir `"stripe"` (`https://mcp.stripe.com`) em `tools/ide-mcp-manifest.json`.
- Motivo: eventos da conta Stripe live usam a versao `2026-10-28.endive` (onde o ID de assinatura na fatura fica aninhado em `parent.subscription_details`), e unificar o MCP do Stripe cross-IDE acelera futuras atualizacoes e diagnosticos de pagamentos.
- Descartado: depender apenas de `invoice.subscription` legado ou configurar MCP Stripe manualmente fora do manifesto compartilhado.

## ADR-018 (2026-11-26) Auditoria SEO 20 Pontos: 404 Real, 301s, SSR /comparar, Canonicals Unicos, sameAs & AuthorBio
- Decisao: remover `src/app/loading.tsx` e `src/app/programas/[slug]/loading.tsx` para restaurar HTTP `404` real em rotas dinamicas (`notFound()`), centralizar redirecionamentos `301` (`/musica`, `/anuncie`, `/anuncie/contrato`, `/blog/renda-extra`, `/comparador`) em `next.config.ts`, converter `/comparar` em Server Component + cliente, remover `canonical` do `layout.tsx`, preencher titulos/canonicals unicos, adicionar `sameAs` em `Organization`, zerar orfas no `footer.tsx` e montar `<AuthorBio />` factual (`NKL_oficial`).
- Motivo: `loading.tsx` forcava streaming `200` com `<meta noindex>` (Soft 404), `canonical` no root `layout.tsx` vazava `/` para rotas filhas sem canonical, `next/navigation redirect()` emitia `307`, titulos replicavam `| Portal NKL` e `/comparar` dependia de fetch client-side.
- Descartado: manter `loading.tsx` com wrapper condicional ou inventar biografias/redes nao verificadas em `sameAs`.

## ADR-017 (2026-11-24) Saneamento Supabase 0050, Build Phase Segura na Vercel, IDE Clean & 5 Pilares SEO Renda Extra
- Decisao: aplicar `0050_performance_fk_indexes_and_rls_policies.sql` (24 indices de FK + policies restritivas `deny_direct_client_access` em 37 tabelas Drizzle server-only), isolar placeholders de env apenas em `NEXT_PHASE === 'phase-production-build'` com `/*turbopackIgnore: true*/` nos `readFile` locais, suprimir scans de docs/HTML/skills em `.vscode/settings.json`, e implantar os 5 pilares SEO (`SearchAction`, `FAQPage`, 8 hubs ISR, malha interna `/programas/[slug]` e `sitemap.ts` sem redirect).
- Motivo: zerar 61 avisos acionaveis do Supabase Advisor, corrigir falha `/api/ads/click` em Vercel Preview builds sem expor segredos de producao, eliminar 238 falsos positivos na IDE e concentrar autoridade semantica de `renda extra` no Google.
- Descartado: desabilitar validacao Zod de env em runtime, abrir politicas RLS permissivas para `anon` ou replicar secrets de producao em Preview.

## ADR-016 (2026-11-24) Colisores Fantasma Arredondados + Fluido +30% Chroma + Checklist Offline
- Decisao: substituir caixas fixas no fluido por `buildGhostObstacleRect` (colisor menor interno com `rx/ry` ate `0.5` e filtro `hasPaintedSurface` para ignorar wrappers transparentes), elevar saturacao das paletas WebGL/Canvas2D com reforco `+32%` de croma em `DISPLAY_SHADER`, destacar explicitamente `55 formas reais` em `/programas` e consolidar o roteiro manual de afiliados/KDP/Cloudflare em `docs/CHECKLIST-OFFLINE-NKL.md`.
- Motivo: eliminar contornos quadrados ao redor de circulos/cards curvos, remover aparencia acinzentada sem queimar fundo escuro ou perder contraste claro, evidenciar a cobertura completa de renda extra e entregar lista acionavel para operacao offline.
- Descartado: injetar nodes fantasma reais no DOM (overhead de layout/mutation) ou aumentar alpha global no dark mode (lavaria o fundo escuro).

## ADR-015 (2026-11-24) Desbloqueio dos 6 Idiomas, Upsell 30%/50%, Catalogo 55 + Mural Dinamico e Push por Sub-App
- Decisao: liberar os 6 idiomas (`comingSoon: false`) com `LanguageAiAndPlanner` e desconto progressivo automatico no Stripe (`nkl_idioma_30`/`nkl_idioma_50` via contagem de `guide_purchases`), expandir `partner_programs` para 55 (15 cards/pagina + recursos do portal integrados) e `business_profiles` para 18 (Top-3 com playbooks reais), abrir `/mural-de-parceiros` ilimitado agrupado por `businessCategory`, segmentar `push_subscriptions.app_scope` com envio no `/admin`, e gerar livro Amazon KDP em Kindle + 6x9" via `build-amazon-book.ts`.
- Motivo: transformar a entrega de idiomas em pacote completo irresistivel, atender perfis sem capital e com investimento inicial com clareza realista, permitir crescimento ilimitado de anunciantes por area e segmentar comunicados por sub-app instalado.
- Descartado: manter 5 idiomas travados em `coming-soon`, limitar `/mural-de-parceiros` aos 10 slots fixos do in-feed ou acoplar envio de notificacoes exclusivamente a chaves VAPID ausentes.

## ADR-014 (2026-11-24) Propagacao de `productSlug` no Checkout e Provisionamento Stripe Live -> Vercel
- Decisao: propagar `productSlug` explicito de `ProductCheckoutClient` ate `/api/payments/create-ai-checkout`, `/api/payments/create-guide-checkout` e `buildGuidePurchaseCheckoutParams`; criar em `acct_1UZsOzQzOKRNmIif` o catalogo `IA na Prática NKL` (`prod_VgX0id233sZwnv`, 2 precos BRL) + webhook de 13 eventos (`we_1Uf9wpQzOKRNmIifj8PgQnwE`) enviando `STRIPE_WEBHOOK_SECRET` direto em memoria para a Vercel via stdin, e remover as 8 vars legadas Hotmart/MercadoPago.
- Motivo: evitar fallback errado de SKU entre `bussola-negocios`/`pacote-renda-extra` e `ferramenta-ia`/`curso-ia-pratica`, ativar os endpoints de checkout/webhook Live na Vercel sem expor segredos em logs ou historico, e eliminar variaveis mortas.
- Descartado: depender apenas de `offerVariant` legado no webhook ou gravar segredos via argumentos de shell/arquivos temporarios.

## ADR-013 (2026-11-23) Execucao da Fase B Remota + Endurecimento RLS/RPC no Supabase
- Decisao: aplicar apenas as migracoes faltantes `0041`, `0046`, `0047` e `0048` em `vgogceknmqdqzzpztkrr` mantendo `relrowsecurity = true` default-deny nas tabelas acessadas apenas via Drizzle server-side (`user_entitlements` com `user_entitlements_select_own`), revogar `EXECUTE` de `public.rls_auto_enable()` para `PUBLIC, anon, authenticated`, e subir os 11/11 ativos pagos em `guide-assets-private`.
- Motivo: `0042`–`0045` ja estavam aplicadas no banco de producao, o codigo nao consulta essas tabelas via PostgREST no cliente, e o Security Advisor exigia bloqueio imediato da funcao `SECURITY DEFINER` (`0028`/`0029`) antes do upload de todos os guias privados.
- Descartado: re-aplicar `0042`–`0045` manualmente ou abrir politicas `anon`/`authenticated` permissivas em tabelas exclusivas do servidor (`quiz_leads`, `ai_access_grants`).

## ADR-012 (2026-11-22) Obstaculos Solidos DOM na Simulacao Navier-Stokes
- Decisao: rasterizar caixas arredondadas dos cards e blocos visiveis da home em `fluid-obstacles.ts` (`uObstacles` RGBA na GPU + array 1-canal no fallback Canvas2D), aplicando reflexao de divergencia, condicao de Neumann na pressao, deslizamento livre (free-slip) sem penetracao e descarte no shader de exibicao, sincronizando via flag `obstaclesDirty`.
- Motivo: fazer o fluido colidir fisicamente com as bordas dos elementos e escoar ao redor em vez de passar por tras dos containers, sem disparar `getBoundingClientRect` ou uploads WebGL ociosos quando nao ha scroll/resize/mutacao.
- Descartado: recortar apenas com CSS/SVG estatico (sem fisica de deflexao no campo de velocidade) ou varrer o DOM em todo frame mesmo parado.

## ADR-011 (2026-11-20) Fluido Submerso em Cards + Desbloqueio Windows Reduced-Motion + Capas 16:9
- Decisao: desacoplar o fluido/parallax de `prefers-reduced-motion` (que congelava o canvas no Windows quando `SPI_GETCLIENTAREAANIMATION=False`), expor controle explicito `PortalFluidToggle`, adicionar `displaceRect()` em WebGL2/Canvas2D para cards empurrarem o fluido no scroll, substituir 15 capas por arte editorial 960x540 mantendo `idioma-chines.jpg`, e isolar `.worktrees`/`AntigoNKL` nas configs de lint/TS/IDE.
- Motivo: restaurar interatividade continua para visitantes em Windows com animacoes do sistema desligadas, criar sensacao fisica de containers submersos em liquido e eliminar falso-positivos de CSS/TS/Tailwind do workspace.
- Descartado: manter trava automatica por `matchMedia('(prefers-reduced-motion: reduce)')` e apagar worktrees Git.

## ADR-010 (2026-11-20) Marca Portal NKL + Sub-apps por Area + CTA Unico de Conta + Fluido dt-Independente
- Decisao: unificar a marca instalavel principal como `Portal NKL` (removendo `Rumo`), nomear cada sub-app PWA pela sua area (`Renda Extra`, `Musica`, `Idiomas`, `IA na Pratica`), exibir apenas um botao contextual de conta (`Entrar` ou `Minha conta`), e corrigir a dissipacao por `dt` e forca por substep nos motores `webgl-fluid-engine.ts` e `fluid-simulation.ts`.
- Motivo: evitar dupla entrada redundante na barra, alinhar o nome instalado no celular ao dominio escolhido pelo usuario e garantir rastros fluidos visiveis ao mexer com mouse, toque e rolagem tanto no tema claro quanto no escuro.
- Descartado: manter marca separada `Rumo`, botoes simultaneos `Entrar` + `Minha conta` e divisao de velocidade por substeps.

## ADR-009 (2026-11-20) Funil Seletor de Trilha e PWAs isolados (marca substituida por ADR-010)
- Decisao: estruturar a home em 4 trilhas (`src/config/tracks.ts`) levando a `/instalar?trilha=...` -> `/ofertas/[slug]` (`src/config/products.ts`), e servir manifests isolados em `/app/[slug]/manifest.webmanifest` apenas para ferramentas standalone (`bussola-negocios`, `ferramenta-ia`), substituindo a marca raiz Rumo por `Portal NKL` conforme ADR-010.
- Motivo: transformar a entrada por objetivo em um funil claro sem jargao corporativo e permitir instalacao dedicada por aplicativo no celular sem prefixo NKL nem mistura entre ferramentas e e-books estaticos.
- Descartado: manter um unico manifest generico para todas as ferramentas ou links diretos de card pago para fluxos internos sem pagina de oferta.

## ADR-008 (2026-11-20) Acesso individual por SKU em `user_entitlements` + guard no servidor
- Decisao: isolar cada produto pago por `(user_id, product_slug)` na tabela `user_entitlements` (`drizzle/0048_user_entitlements.sql`, `src/lib/entitlements.ts`), exigir `requireProductAccess(slug)` nas rotas protegidas (`/app/[slug]`, `/quiz-negocios`, `/resultado`, `/ia/curso`, `/ia/resultado`) e liberar/revogar via webhook Stripe (`product_entitlement`).
- Motivo: garantir no servidor que o comprador acesse somente os SKUs adquiridos sem vazamento entre produtos, contas ou rotas diretas nao autenticadas, mantendo `Minha Conta` como hub fiel.
- Descartado: flag unica de assinatura global no perfil ou bloqueio apenas visual no cliente.

## ADR-007 (2026-11-19) Manifesto cross-IDE + sync nao destrutivo
- Decisao: centralizar servidores MCP em `tools/ide-mcp-manifest.json` e sincronizar `.vscode/mcp.json`, `.mcp.json`, `.cursor/mcp.json` e `~/.gemini/config/mcp_config.json` via `scripts/sync-ide-configs.mjs`.
- Motivo: compartilhar MCPs, CLIs (`ide:doctor`) e extensoes (`.vscode/extensions.json`) entre VS Code, Antigravity, Cursor e Claude Code sem apagar configuracoes previas do usuario.
- Descartado: sobrescrever configs globais (`%APPDATA%\Code\User\mcp.json`) ou replicar `${input:clarity-api-token}` fora do VS Code.

## ADR-006 (2026-11-19) Memoria persistente `.ai-memory/` + skill de grafo
- Decisao: memoria cross-IDE versionada em `.ai-memory/` consultada por BFS ponderado (`ai-memory-graph`).
- Motivo: agentes recuperam so os nos conectados relevantes, sem varrer `docs/` inteiro; protocolo unico em AGENTS.md.
- Descartado: memoria apenas em vault externo (nao versionada) e embeddings/vetores (dependencias e custo).

## ADR-005 (2026-11-19) 5 e-books nao ingleses marcados `coming-soon`
- Decisao: espanhol, italiano, frances, alemao e chines exibem "Em breve" no registro e nas paginas.
- Motivo: conteudo ainda nao validado para venda; evitar checkout de produto incompleto.
- Descartado: manter checkout ativo para todos os idiomas e remover as paginas (perda de SEO).

## ADR-004 (2026-11-19) E-books pagos fora de `public/guias/`
- Decisao: arquivos pagos movidos para `private-assets/guias/` (gitignored); fonte do ingles em `src/content/guias/`.
- Motivo: `public/` e servido sem autenticacao; entrega so via bucket privado com marca d'agua.
- Descartado: ofuscar nomes de arquivo em `public/` e bloquear por middleware (seguranca por obscuridade).

## ADR-003 (2026-11-19) Home musical em `/musica/naipe_cordas`
- Decisao: `/` vira hub multivertical; home musical migra para `/musica/naipe_cordas`, preservando sub-rotas existentes.
- Motivo: portal cresceu alem de musica; registro central alimenta a home base.
- Descartado: renomear/mover sub-rotas musicais (quebra de links e SEO) e home unica mista.

## ADR-002 (2026-11-19) MCP local 9router desacoplado do Cline
- Decisao: `tools/deepseek-mcp.ts` chama o 9router com `fetch()` nativo (Node >= 22); Cline vira fallback opcional.
- Motivo: menos dependencias, controle de timeout/retry e workers paralelos limitados (1-3).
- Descartado: manter `@cline/sdk` como caminho principal (acoplamento e falhas em Windows).

## ADR-001 Stripe como autoridade de pagamento
- Decisao: estado de compra so muda via webhook assinado e idempotente (`stripe_webhook_events`).
- Motivo: evitar fraude por redirect de sucesso e duplicidade de eventos.
- Descartado: confirmar compra pela pagina de sucesso no cliente.
