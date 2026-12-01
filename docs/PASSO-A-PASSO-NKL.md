# Passo a Passo Sugerido — NKL_OFICIAL

Este guia concentra apenas as acoes manuais que dependem das suas contas externas. Toda a parte tecnica do portal (Combao Clube NKL, timer real 30min/2x, 10 idiomas com 15 PDFs privados no Supabase, Bussola IA de negocios reais, performance AVIF/ISR/WebGL diferido e contas Admin/Assinante) ja esta publicada em `https://nkloficial.com.br`.

---

## Bloco 1 — Hoje (15 minutos · maior impacto imediato)

1. **Testar suas 2 contas ao vivo em `https://nkloficial.com.br`:**
   - Entrar com `ni2co3san9@gmail.com` em `/admin` e disparar 1 notificacao Web Push de teste para confirmar o painel de administrador geral.
   - Entrar com `cacanerd09@gmail.com` em `/minha-conta` e testar Bussola IA, Curso/Estudio IA e downloads dos e-books para validar a experiencia completa de assinante.
2. **Google Search Console (3 minutos):**
   - Abrir o alerta *Dados estruturados de: Conjuntos de dados* (`license` ausente) e clicar em **Validar correcao**.
   - Em *Sitemaps*, reenviar `https://nkloficial.com.br/sitemap.xml` (agora inclui os 10 idiomas).
3. **Vercel Domains (2 minutos):**
   - Acessar `Vercel -> portal-nkl -> Settings -> Domains`.
   - Configurar `www.nkloficial.com.br` como **Redirect (308) -> `nkloficial.com.br`** para eliminar duplicidade de indexacao.
4. **Bing Webmaster Tools (2 minutos):**
   - Acessar Bing Webmaster Tools e clicar em **Importar do Google Search Console** (o IndexNow ja esta ativo no site).
5. **Silenciar alerta da Stripe Sandbox (1 minuto):**
   - Na Stripe, alternar para **Modo de teste / Sandbox** (`acct_1UbswFItNBn1daZu`) e excluir o webhook `we_1Ufv9SItNBn1daZuZSTEfbYX`. (Os pagamentos reais da conta Live `acct_1UcBBKI4kUNNokuF` nao sao afetados.)

---

## Bloco 2 — Dinheiro na Mesa (Afiliados · 30 minutos no seu ritmo)

1. Abrir `docs/LINKS-AFILIADOS-PENDENTES.md`.
2. Priorizar o cadastro de afiliado nas plataformas com mais cliques (ferramentas de IA, clipping de videos e renda extra em destaque).
3. Anotar os links gerados e enviar na proxima sessao para atualizacao em lote no Supabase e no catalogo.

---

## Bloco 3 — Trafego Organico Gratuito (Esta Semana)

1. **Postar os Reels 9:16 prontos:**
   - Os videos da fabrica estao em `nkl-video/factory/` (e o editor Stories v4 em `scripts/video-editor/`).
   - Publicar no **Instagram Reels, TikTok, YouTube Shorts e Kwai** direcionando para:
     - `https://nkloficial.com.br/programas` (catalogo de renda extra)
     - `https://nkloficial.com.br/idiomas` (10 idiomas por R$ 19/mes)
     - `https://nkloficial.com.br/guias/renda-extra` (Combao Clube NKL)
2. **Publicar o Livro Flagship (`57 Formas de Renda Extra`):**
   - **Amazon KDP (Kindle + Paperback 6x9"):** arquivos finais e metadados em `private-assets/amazon-book/` (`KDP-METADADOS-E-PUBLICACAO.md`).
   - **Demais plataformas (UICLAP, Clube de Autores, Google Play Livros, Draft2Digital):** kits prontos em `private-assets/book-multiplatform/`.

---

## Bloco 4 — Acompanhamento em 7 Dias (Conversao)

1. Abrir `/admin`, PostHog e Microsoft Clarity apos 7 dias de trafego.
2. Verificar quais portas de entrada (`/programas`, `/idiomas`, `/ia/oferta`, `/ofertas/bussola-negocios`, `/guias/renda-extra`) mais geram `begin_checkout` no Combao Clube NKL.
3. Dobrar a aposta nos angulos/CTAs vencedores e ajustar os que tiverem menor clique.
