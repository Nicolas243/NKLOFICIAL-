# Handoff Standalone — Sound Chart v2 (`/guia-de-cordas`)

Se a cota principal do Antigravity acabar, rode o GitHub Copilot CLI diretamente na raiz do repositório:

```powershell
copilot
```

E peça: `Leia docs/HANDOFF-SOUND-CHART-V2.md e continue a partir dos itens ainda pendentes.`

---

## Regras Obrigatórias do Projeto (`AGENTS.md`)
- Next.js 16, React 19, Drizzle, Supabase, Tailwind v4.
- Nunca imprimir, gravar ou commitar `.env.local` / segredos.
- Nunca fazer `git push`, deploy de produção ou migration remota sem aprovação explícita.
- Zero emojis na UI e nos textos.
- Validar com `npm run verify` (`lint`, `typecheck`, `build`).
- Atualizar `.ai-memory/activeContext.md` (<80 linhas), `.ai-memory/progress.md`, `.ai-memory/decisionsLog.md` e rodar `node .agents/skills/ai-memory-graph/scripts/memory-graph.mjs build`.

---

## Os 16 Requisitos Solicitados pelo Usuário

1. **Bordas nítidas nos tiles do gráfico (`sound-chart-studio.tsx`):** `ProductTileArt` deve usar borda externa de `3px` com a cor exata da categoria (`resolveCategoryStyle(item).color`: Núcleo Sintético `#2563eb`, Núcleo de Aço `#ea580c`, Tripa Natural `#ca8a04`, Híbrido `#7c3aed`) e contraste nítido em claro/escuro.
2. **Qualidade máxima das fotos + Zero margem branca (`public/images/music-chart/*.webp`):**
   - Buscar **fotos originais reais** da internet para TODOS os breus, cavaletes, espaleiras, queixeiras, arcos, estojos, tipos de instrumento e cordas (proibido imagem gerada/genérica).
   - Recortar toda borda/margem branca (`sharp.flatten('#ffffff').trim({ threshold: 28 })`) e salvar em `320x320` `.webp` (`quality: 90`, `fit: 'contain'`, fundo `#ffffff` sem padding interno para itens escuros aparecerem no tema escuro).
   - Re-buscar em alta resolução (`>= 320px`) as capas de cordas que ainda estão em `120x120` (extraídas do PDF) e `dominante-orchestral.webp`.
   - Em `ProductTileArt`, remover `p-0.5` (`p-0`).
3. **Avaliação estruturada (sem spam de 1 clique, para TODOS os itens):**
   - Remover o `<select>` instantâneo dos cards da lista e os botões crus 0–10 diretos no painel.
   - Criar botão **`Avaliar item`** em todos os itens (cordas, breus, cavaletes, espaleiras, queixeiras, arcos, estojos, tipos-instrumento).
   - Abrir modal via `createPortal` (`z-[350]`) onde **nenhum campo é obrigatório**: Nota (0–10), Posição no eixo X (mais para esquerda / correta / mais para direita), Posição no eixo Y (mais para baixo / correta / mais para cima), Pontos rápidos (Projeção, Durabilidade, Custo-benefício: 1–5), Comentário livre e botão **`Salvar avaliação (OK)`** (salvando em `nkl_user_music_reviews_v2` e sincronizando nota numérica com `nkl_user_music_ratings_v1`).
4. **Expansão real de Breus (`ROSIN_CHART_SEEDS` em `music-sound-charts-data.ts`):**
   - Expandir para ~32+ breus reais: Pirastro (`Goldflex`, `Schwarz`, `Oliv/Evah`, `Evah Pirazzi Gold`, `Eudoxa`, `Obligato`, `Tonica`, `Piranito`, `Perpetual`, `Cello`, `Cellisto`), `Bernardel`, `Hill Light/Dark`, `Cecilia/Andrea Solo/Sanctus/A Piacere`, `Jade L'Opéra`, `Kaplan Artcraft/Premium`, `D'Addario Natural`, `Hidersine 1V/3V/6V`, `Liebenzeller Gold/Silver`, `Melos Light/Dark/Viola/Cello/Bass`, `Guillaume`, `Millant-Deroux`, `Thomastik Artist/Peter Infeld/Dominant/Two-Step`, `Larsen`, `Leatherwood Bespoke`, `Kolstein Ultra/All-Weather`, `Pop's`, `Carlsson`, `Nyman Harto`, `Mauro Calixto`, `Paganini`, `Breu Estudante Nacional`. Cada breu com `imageUrl` próprio e foto real original.
5. **Lojas em 1 linha compacta (`music-store-links.tsx`):** `StorePurchaseGrid` exibindo Amazon, Mercado Livre, Shopee e eBay em **1 única linha** compacta no desktop (`grid-cols-2 sm:grid-cols-4`), e exportar `CompactStoreRow`.
6. **Botão `Comprar` na `Lista completa` (`sound-chart-studio.tsx`):** em cada card da lista, ao lado de `Comparar` e `Ver detalhes`, adicionar botão `Comprar` que expande `CompactStoreRow` (4 lojas em 1 linha).
7. **Cordas de Viola baratas/acessíveis no Brasil (`NON_VIOLIN_STRING_SEEDS`):** adicionar `Mauro Calixto`, `Paganini PE950`, `Paganini PE980`, `Giannini GEAVA`, `Alice A803`, `Alice A806`, `NIG`, `Strinberg`, `Dominante Orchestral`, `Orquezz PRO`, `Pirastro Piranito`, `Pirastro Chromcor`, `Thomastik Alphayue`, `Thomastik Spirit`, `Thomastik Superflexible`, `D'Addario Pro-Arte`, `D'Addario Ascenté`, `Corelli Crystal` para Viola.
8. **Remover `Qualidade` redundante -> `Nível` + `Nota` (`sound-chart-studio.tsx`):** remover filtro/pills `Qualidade` e adicionar `Nota mínima` (`Todas`, `7.5+`, `8.0+`, `8.5+`, `9.0+`).
9. **Filtro inteligente em 1 linha (`sound-chart-studio.tsx`):** `Busca rápida`, `Núcleo / Material`, `Nível`, `Nota`, `Marca` em `lg:grid-cols-5`.
10. **Parallax musical contínuo infinito (`parallax-background.tsx`):** manter malha colmeia original (40 luthiers/instrumentos + 17 símbolos), trocar o salto direto do mouse por **deriva contínua infinita em loop** (`requestAnimationFrame` + `% layerWidth / layerHeight`) onde o mouse apenas inverte/direciona suavemente o sentido horizontal do movimento.
11. **Preços realistas por instrumento + presets dinâmicos:** adicionar `priceByInstrument` e `resolveItemPriceRange(item, instrument)` em `music-sound-charts-data.ts` (ex.: contrabaixo acústico 3/4 de `R$ 4.200` a `R$ 250.000+`, nunca `R$ 450`/`R$ 750`). Substituir `PRICE_PRESETS` fixos por buckets dinâmicos calculados do `scopedItems`.
12. **Links de afiliado limpos (nunca baixo elétrico!):** auditar `searchTerm` e `GENERATED_AFFILIATE_SHORTLINKS` em `music-sound-charts-data.ts` e `music-affiliate-links.ts` — sempre `"contrabaixo acústico"` / `"3/4"` (nunca guitarra/baixo elétrico) e corrigir buscas trocadas.
13. **Fundo único infinito + Eixos/Abscissas sempre visíveis (`sound-chart-studio.tsx`):** fundo uniforme `bg-background` no card/viewport/canvas sem costura de cor. Fixar rótulos de eixos (`yTop`, `yBottom`, `xLeft`, `xRight`) e cantos de quadrante no overlay da viewport para aparecerem sempre ao abrir (inline e tela cheia).
14. **Espaleiras acessíveis (`SHOULDER_REST_CHART_SEEDS`):** adicionar `Esponja / Almofada Estudante (R$ 15–40)`, `Spalla / Dolphin / Michael (R$ 40–95)`, `FOM ME-044 / ME-054 (R$ 70–125)`, `Paganini / Orquezz (R$ 45–110)`.
15. **Arcos separados (`BOW_CHART_SEEDS`):** separar `Maçaranduba Estudante (R$ 80–160)` e `Maçaranduba Oficina (R$ 160–290)` de `Pau-Brasil Verdadeiro (R$ 380–950)`. Adicionar `Fibra de Vidro Glasser`, `Fibra de Carbono Estudante`, `Fibra de Carbono com Núcleo de Madeira / Híbrido (R$ 750–2.200)`, `CodaBow Diamond GX / Marquise` e `Arcus S/M/T`.
16. **Scroll dentro do gráfico + botões direcionais laterais (`sound-chart-studio.tsx`):** wheel normal sobre a viewport rola o gráfico (`Shift + wheel` horizontal, `Ctrl/Cmd + wheel` zoom) prevenindo scroll da página; adicionar botões discretos `↑ ↓ ← →` na lateral da viewport.
