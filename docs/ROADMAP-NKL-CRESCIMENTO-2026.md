# Roadmap Portal NKL 2026 — Vercel, Afiliados Pendentes, Melhorias e Escala Orgânica

Documento prático de execução para Nicolas Santos (`ni2co3san9@gmail.com`), cobrindo:
1. Redução de consumo na Vercel (o que entrou no ar hoje + ações externas de custo zero).
2. Melhorias prioritárias do site (`nkloficial.com.br`) para os próximos 30, 60 e 90 dias.
3. Lista completa das 19 plataformas publicadas sem link de afiliado e sugestão comercial para cada uma.
4. Máquina de divulgação orgânica em múltiplas redes de vídeo curto, Pinterest e automação de postagens sem gastar dinheiro.

---

## 1. Consumo na Vercel — O que já foi aplicado no código e o que fazer fora do código

### Já implementado hoje no código
- **Bypass de Supabase no `proxy.ts` para visitantes anônimos e bots:** antes, toda visita ou rastreador em página pública disparava chamada de sessão no Supabase dentro da Function de borda. Agora rotas públicas sem cookie de sessão (`sb-*`) passam direto sem consumir invocação de autenticação nem rede extra.
- **Matcher estático ampliado:** extensões `.avif`, `.woff`, `.woff2`, `.json` e `.map` foram excluídas do middleware.
- **ISR aumentado para 1 hora (`revalidate = 3600`)** em `/programas`, `/programas/[slug]`, `/programas/pesquisas-remuneradas`, `/programas/iniciantes` e `/sitemap.xml`, com invalidação imediata via `revalidateTag('partner-programs')` sempre que você salvar qualquer edição no `/programas/admin`.
- **Cache de imagens ampliado para 30 dias (`minimumCacheTTL: 2592000`)** em `next.config.ts`, reduzindo transformações e regravações de imagem na Vercel.

### Próximos passos externos de custo zero na Cloudflare / Vercel
1. **Monitorar o maior vilão no painel Vercel (`Project > Usage`):** confira na barra de uso qual métrica está perto do teto: *Fast Origin Transfer / Edge Requests*, *Function Invocations* ou *Image Optimizations*.
2. **Se `Image Optimizations` estiver alto:** como suas imagens em `/images/` já são `.jpg` e `.png` leves (entre 50 KB e 120 KB), podemos adicionar `unoptimized: true` em `next.config.ts` para imagens locais ou servir direto pela Cloudflare CDN sem gastar cota de otimização da Vercel.
3. **Ativar regra de cache na Cloudflare (plano Free) para assets:** como `nkloficial.com.br` usa DNS na Cloudflare, mantenha o proxy ativo (nuvem laranja) apenas para assets estáticos / páginas públicas sem atrapalhar os webhooks do Stripe (`/api/payments/stripe-webhook` com Bypass de Cache).
4. **Plano B sem limite apertado (se o tráfego orgânico explodir antes da receita pagar o Vercel Pro):** rodar o Next.js no **Cloudflare Workers via OpenNext** (Workers tem cota gratuita muito generosa de largura de banda e requisições) mantendo Supabase no banco.

---

## 2. Roadmap de Melhorias no Site (30 / 60 / 90 Dias)

### Dias 1 a 14 — Conversão e Dados Reais
- **Acompanhar o piloto Voissy no `/programas/admin`:** após os primeiros 7 dias, comparar quantos cliques entraram em `nkl_pesquisas` vs `nkl_iniciantes` vs `nkl_catalogo` vs `nkl_ficha` e cruzar com cadastros DOI confirmados na sua conta Voissy.
- **Follow-up do Lote 1 de 10 parcerias (D+4 e D+9):** responder no mesmo fio para quem não abriu ou não retornou, anexando print limpo dos cliques orgânicos do `/programas/admin` e dos resultados reais (120 indicações Honeygain, 80 Respondent, 77 Babel Audio).
- **Ligar Google Search Console + Bing Webmaster Tools:** enviar `/sitemap.xml` no GSC e importar em 1 clique no Bing Webmaster Tools (IndexNow já está ativo no código para indexar automaticamente no Bing/ChatGPT Search quando você publica ou edita uma empresa no Admin).
- **Revisar quickbacks no Clarity em `/programas/jumptask` e `/programas`:** adicionar no topo da descrição da JumpTask uma linha direta de "quanto paga por microtarefa + saque mínimo real" para reduzir saída rápida de usuários buscando dinheiro instantâneo.

### Dias 15 a 45 — Receita Recorrente e Conteúdo
- **Preparar Guia PDF v2 de WhatsApp:** usar a versão v2 com Voissy, Mercor, Goodwall e Honeygain no Top 5 logo nas primeiras páginas, com links curtos rastreados via `/api/programs/go/<slug>?placement=whatsapp_pdf` para medir exatamente quantos cadastros vêm dos grupos de WhatsApp.
- **Enviar Lote 2 de prospecção (próximas 10 plataformas)** escolhendo primeiro as empresas SaaS da lista de afiliados pendentes abaixo (Make.com, OpusClip, Lovable, Whop).
- **Testar A/B do CTA na oferta única (`/guias/renda-extra`):** verificar no `/admin` qual variação do `cta_variant` e qual ângulo do timer de 30 minutos está gerando maior taxa de clique no Stripe.

### Dias 46 a 90 — Escala e Blindagem
- **Integrar alertas semanais de cliques por e-mail/push:** resumo automático no painel `/admin` comparando taxa de cliques dos parceiros `NKL Aprova` / `sponsored_paid` vs orgânicos.
- **Saneamento contínuo de catálogo:** remover ou rebaixar qualquer plataforma que passar 30 dias com relatos ruins de pagamento, mantendo a reputação do diretório intacta (isso é seu principal argumento de venda para parceiros).
- **Alinhar os 2 testes legados pendentes** (`portal-areas.test.ts` e teste #20 de `e2e/program-catalog.spec.ts`) para a suíte completa voltar a ficar 100% verde em CI.

---

## 3. Lista Completa das 19 Plataformas Publicadas Sem Link de Afiliado

Levantamento exato no banco Supabase (`status = 'published'` e `affiliate_url` vazio):

### Prioridade Alta — Programas de Afiliados Abertos e Comissão Recorrente
1. **Make.com — Automação e Assistentes de IA para Negócios** (`automacao-ia-negocios-locais`)
   - *Ação:* entrar no programa oficial da Make via **PartnerStack** (paga ~20% a 35% recorrente por assinatura).
   - *Por que priorizar:* cada cliente que assinar Make pelo seu guia gera comissão recorrente em dólar todo mês.
2. **OpusClip — Edição de Cortes e Vídeos Curtos com IA** (`edicao-cortes-virais-ia`)
   - *Ação:* aplicar para o programa de afiliados da OpusClip (comissão recorrente de ~25% a 30% via Rewardful/PartnerStack).
   - *Por que priorizar:* conversa diretamente com seu público de cortes e vídeos curtos.
3. **Lovable / Replit — Micro-SaaS e Sites com IA** (`micro-saas-vibe-coding`)
   - *Ação:* ativar link de referral/partner da Lovable ou Replit (além do guia de ferramentas de IA em `/ia/guia-ferramentas`).
   - *Por que priorizar:* ticket alto em dólar e busca crescente no Brasil.
4. **Whop — Clipping de Vídeos (Ganhe por Views)** (`clipping-videos-remunerado`)
   - *Ação:* gerar seu link de afiliado Whop (Marketplace / Content Rewards) ou da plataforma de clipping principal que você mais indica.
5. **Etsy / Gumroad — Loja de Templates e Produtos Digitais** (`loja-templates-etsy-gumroad`)
   - *Ação:* entrar no programa oficial da Etsy pela **Awin Brasil/Global** ou complementar com links de ferramentas usadas na loja (Canva Pro / Shopify / Kit).
6. **Redes CPA — AffiliaXe** (`redes-cpa-affiliaxe`)
   - *Ação:* criar conta de publisher na AffiliaXe e usar seu referral link de publisher (paga 5% vitalício sobre o faturamento dos afiliados indicados).

### Prioridade Média — Parcerias Diretas ou Redes Brasileiras
7. **Alibaba / Shopee — Importação Direta e Revenda Online** (`sourcing-importacao-revenda`)
   - *Ação:* conectar no **Shopee Afiliados** (se ainda não estiver nesse card específico) e/ou rede **Impact / Admitad** para Alibaba/AliExpress.
8. **Livelo / Esfera — Milhas, Pontos e Cashback Estratégico** (`milhas-cashback-pontos`)
   - *Ação:* cadastrar **Méliuz**, **Cuponomia** ou **Banco Inter / Nubank Indique e Ganhe** como CTA secundário ou principal com link de indicação que dá bônus no cadastro.
9. **Brave Creators / Buy Me a Coffee — Monetização de Atenção Web** (`monetizacao-atencao-web`)
   - *Ação:* já possui o link secundário do Buy Me a Coffee (`invite/ni2co3san9c`); verificar se deseja colocar esse link também como `affiliate_url` principal ou manter o Brave Creators como institucional.
10. **Flambra** (`flambra`) — *Ação:* validar se a plataforma oferece programa de indicação/parceria para criadores UGC no Brasil; caso não responda ou tenha baixa conversão, avaliar substituir ou consolidar.
11. **Hub** (`hub`) — *Ação:* verificar URL correta (atualmente `hub.com/`) e checar programa de indicação direto caso seja diferente do `apphub` (`app.hub.xyz`) para evitar duplicidade no catálogo.
12. **Testes UX Narrados (UserTesting)** (`testes-ux-narrados`) — *Ação:* a UserTesting raramente paga CPA de testadores para pequenos portais; sugira incluir **Userlytics** ou **Trymata** junto ou enviar e-mail de piloto de 30 dias.
13. **Walmart Marketplace (Revenda e Arbitragem)** (`walmart-marketplace-revenda`) — *Ação:* conectar afiliado de software de sourcing/arbitragem (ex.: Helium 10 / Jungle Scout / Wise Business) caso a própria Walmart Affiliate recuse tráfego fora dos EUA.

### Autoridade Orgânica — Sem Afiliado Direto, Usar Para Vender Clube NKL / Hotmart
14. **Estratégia Canal Dark YouTube + NotebookLM** (`canal-dark-youtube-notebooklm`) — *Sugestão:* linkar para `/ofertas/pacote-renda-extra` com parâmetro ou usar afiliado **TubeBuddy** / **ElevenLabs** diretamente no CTA secundário (você já tem ambos!).
15. **SERP Raters (Welocalize / TELUS)** (`serp-raters-welocalize-telus`) — *Sugestão:* empresas de RH raramente pagam afiliado; manter pela busca orgânica gigante no Google e destacar CTA interno para `/idiomas` e `/guias/renda-extra`.
16. **Gestão de Tráfego Pago para Comércios Locais** (`trafego-pago-negocios-locais`) — *Sugestão:* já tem botão `Melhor curso disto` para Hotmart (`R108704338H`); manter Google Ads como destino gratuito e reforçar o link Hotmart / Clube NKL.
17. **Gestão de Google Meu Negócio e SEO Local** (`otimizacao-google-meu-negocio`) — *Sugestão:* adicionar afiliado de ferramenta de SEO local (BrightLocal / Semrush via Impact) ou um curso da Hotmart via `src/lib/partner-program-courses.ts`.
18. **Estudar e Ganhar (Kaggle, Bounties e Desafios)** (`learn-to-earn-bolsas-digitais`) — *Sugestão:* não tem afiliado no Kaggle; usar para atrair público de tecnologia e converter no **Estúdio IA / Clube NKL**.
19. **Guia de Ferramentas de IA para Renda Extra** (`guia-ferramentas-ia`) — *Sugestão:* página interna sua (`/ia/guia-ferramentas`). Preencher os links pendentes lá dentro (Manus, Claude, ElevenLabs, Make, Lovable — listados em `docs/LINKS-AFILIADOS-PENDENTES.md`) transforma esta página em um hub inteiro de afiliados recorrentes.

---

## 4. Motor de Divulgação Orgânica Multi-Canal (Vídeos Curtos + Pinterest + Automação Gratuita)

### A. Criar contas nas outras redes de vídeo curto (1 vídeo matriz -> 6 canais)
Você já tem a fábrica de vídeos em `scripts/video-factory/generate_batch.py` e o pipeline `nkl-stories-video-editor` (9:16 `1080x1920`). Com o mesmo vídeo pronto, publique nativamente sem marca d'água em:
1. **YouTube Shorts** (melhor SEO de longo prazo no Brasil — vídeos continuam trazendo cliques meses depois; coloque o link do portal nos comentários fixados e no link do canal).
2. **TikTok** (alto alcance frio para "renda extra no celular" e "pesquisas que pagam"; após 1.000 seguidores ou conta Business registrada, link direto na bio para `/programas?utm_source=tiktok`).
3. **Instagram Reels + Threads** (você já provou que Threads viraliza para o seu nicho; transformar cada fio viral do Threads em 1 Reels de 30–45s dobra a vida útil do conteúdo).
4. **Kwai Brasil** (público brasileiro massivo procurando aplicativos gratuitos de renda extra no celular — converte muito bem para **Voissy**, **Honeygain**, **AttaPoll** e **Pawns.app**).
5. **Facebook Reels + Grupos / Página Portal NKL** (compartilhamento orgânico ainda entrega bem acima da média no Brasil para público 25–55 anos interessado em renda extra e idiomas).

### B. Pinterest como máquina de tráfego perpétuo (SEO visual sem aparecer)
Diferente do Reels que morre em 48 horas, um Pin bem feito no Pinterest gera cliques durante **6 a 18 meses seguidos**:
1. **Configuração inicial (30 min):** criar conta **Pinterest Business** gratuita para `@nkloficial`, reivindicar o domínio `nkloficial.com.br` (via meta tag ou arquivo HTML) e ativar o link oficial.
2. **5 Pastas principais (palavras-chave de alta busca no Brasil):**
   - `Renda Extra Online Sem Investimento` -> link para `/programas/sem-investimento`
   - `Apps e Sites Que Pagam em Dólar` -> link para `/programas/dolar`
   - `Pesquisas Remuneradas Que Pagam Mesmo` -> link para `/programas/pesquisas-remuneradas` (onde a **Voissy NKL Aprova** está no topo!)
   - `Ferramentas de IA para Trabalhar e Ganhar Dinheiro` -> link para `/ia/guia-ferramentas`
   - `Aprender Idiomas Sozinho em 15 Minutos por Dia` -> link para `/idiomas` e `/guias/ingles`
3. **Formato de alta taxa de clique:** Pins verticais `1000x1500` (proporção 2:3) com título grande legível ("5 apps gratuitos para fazer renda extra pelo celular em 2026" / "Como funciona a Voissy + bônus de 1.200 pontos"), descrição rica com 4–5 palavras-chave e link direto com UTM (`?utm_source=pinterest&utm_medium=organic`).
4. **Ideia Pins / Vídeo Pins:** reaproveitar os mesmos vídeos 9:16 do TikTok/Shorts (sem marca d'água) como Idea Pins no Pinterest apontando para a ficha do programa (`/programas/voissy`, `/programas/honeygain`, etc.).

### C. Automação de posts sem gastar dinheiro
1. **O que você já tem no próprio Portal NKL (`/admin/publicador` + `tools/social-publisher/`):**
   - Publicador multi-canal já integrado ao código com suporte a **Bluesky**, **Mastodon**, **Threads**, **X**, **YouTube**, **TikTok**, **Instagram**, **Facebook**, **Kwai**, **Bilibili**, **Postiz** e **Webhook**.
   - `docker-compose.postiz.yml` já configurado no projeto para rodar o **Postiz** localmente (ou num micro-servidor gratuito) sem mensalidade para agendar calendário de postagens.
2. **Pipeline gratuito passo a passo para rodar em 1 hora por semana (domingo à noite):**
   - **Passo 1:** Escolher 3 plataformas foco da semana (ex.: `Voissy`, `Honeygain`, `Babel Audio` ou `Micro1`).
   - **Passo 2:** Gerar 3 vídeos curtos 9:16 em lote com `scripts/video-factory/generate_batch.py` + 3 imagens `1000x1500` para Pinterest (pode usar o template HTML/Playwright do projeto para exportar PNGs limpos automaticamente em segundos!).
   - **Passo 3 — Agendamento grátis:**
     - **YouTube Studio** (nativo gratuito): agendar os 3 Shorts para terça, quinta e sábado 18h.
     - **Meta Business Suite** (nativo gratuito): agendar Instagram Reels + Facebook Reels simultaneamente.
     - **Pinterest Scheduler** (nativo gratuito): agendar de 5 a 7 Pins espalhados pela semana (Pinterest permite agendar nativamente até 30 dias à frente na conta Business gratuita!).
     - **Metricool (plano Free)** ou **Buffer (plano Free até 3 canais)**: conectar **TikTok + LinkedIn/Threads/Pinterest** para fila automática gratuita.
     - **Make.com (plano Free — 1.000 operações/mês) ou `/admin/publicador`:** configurar um cenário simples: toda nova entrada na sua planilha/RSS de guias dispara automaticamente um Pin no Pinterest + post curto no Bluesky e Threads com o link `/api/programs/go/<slug>?placement=threads`.
   - **Passo 4 — Regra de ouro anti-shadowban:** manter um intervalo mínimo de 3 a 4 horas entre publicações no mesmo canal, variar legendas/ganchos e responder os 5 primeiros comentários de cada post nos primeiros 30 minutos com um guia simples (sem spammar link cru onde a plataforma penaliza).
