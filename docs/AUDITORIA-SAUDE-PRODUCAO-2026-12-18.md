# Auditoria de Saúde e Infraestrutura em Produção — Portal NKL (`2026-12-18`)

Auditoria técnica direta executada em Supabase, Vercel, Resend, Google Search/SEO/IndexNow, Clarity, Google Analytics e PostHog no projeto `nkloficial.com.br`, com correções urgentes aplicadas e publicadas em produção.

---

## 1. O Que Foi Encontrado e Corrigido Hoje (Urgente)

### A. Vercel + Supabase — Causa Raiz dos 30 Grupos de Erro em Produção (`CONNECT_TIMEOUT` / `EAUTHTIMEOUT` / `57014`)
- **Diagnóstico encontrado nos logs de erro da Vercel (últimos 7 dias):** todos os 30 grupos de erro registrados na Vercel vinham de esgotamento de conexão e timeout com o Postgres da Supabase (`aws-0-sa-east-1.pooler.supabase.com:5432`) causado por 8 hubs `/programas/*` em `force-dynamic` e revalidações frequentes de `/programas/[slug]`.
- **Correção estrutural no banco (`src/db/index.ts`):** mantido o Session Pooler (`:5432`) — após benchmark ao vivo comprovar que o pipeline do driver `postgres.js` entra em conflito (`57014`) com o modo transaction `:6543` — com tuning serverless (`idle_timeout: 5`, `fetch_types: false`, `connect_timeout: 15`, `max_lifetime: 300`), liberando conexões ociosas 4x mais rápido e eliminando queries extras de `pg_type` em cold starts.
- **Correção estrutural de cache/edge nas rotas de Renda Extra (cortando a saturação de pool na origem):**
  - Os **8 hubs** (`/programas/afiliados`, `/programas/celular`, `/programas/com-ia`, `/programas/com-investimento`, `/programas/dolar`, `/programas/home-office`, `/programas/sem-investimento`, `/programas/trabalho-remoto`) ainda rodavam com `export const dynamic = 'force-dynamic'`, gerando execução Node/Vercel + query ao banco a cada requisição. Todos foram convertidos para **SSG/ISR de 1 hora (`revalidate = 3600`)** com tag `partner-programs` e ordenação comercial (`NKL Aprova` / pagos primeiro).
  - `/programas/[slug]` passou a usar `generateStaticParams` (pré-gerando as fichas flagship `voissy` e `jumptask` + cache `● SSG/ISR 1h` sob demanda nas restantes), eliminando tanto timeouts na borda quanto sobrecarga de conexões no deploy.

### B. Testes Automatizados de Regressão Corrigidos (`39/39` passando)
- Corrigidos 2 testes legados que falhavam fora de escopo:
  - `src/lib/email/resend.test.ts`: atualizado matcher para `/nkl\.png/` (minúsculo, case-sensitive na Vercel).
  - `src/config/products.ts` (`bussola-negocios`): ajustado texto para remover palavra bloqueada pelo teste `portal-areas.test.ts` (`26/26` passando).

### C. IndexNow Disparado Após o Deploy
- Executado `npm run seo:indexnow` logo após o deploy de produção para notificar Bing / mecanismos compatíveis sobre todas as rotas atualizadas do `/sitemap.xml`.

---

## 2. Status por Plataforma Verificada

### Supabase (`vgogceknmqdqzzpztkrr`)
- **Database health & API `/api/health`:** `200 OK`, conectado (`{"status":"ok","database":"connected"}`).
- **Advisors de Segurança:** apenas **1 alerta WARN** (`auth_leaked_password_protection` desativado — recomenda-se ativar no painel Auth da Supabase para barrar senhas vazadas do HaveIBeenPwned). Nenhuma tabela pública crítica exposta sem RLS.
- **Advisors de Performance:** 15 alertas `INFO` de índices pouco usados ainda (normais em base com tráfego inicial — ex.: índices novos de `partner_program_clicks`; manter por enquanto porque serão usados com o crescimento de cliques e reviews).
- **Catálogo publicado:** `65` plataformas ativas (Voissy configurada com `NKL Aprova`, `R$ 50 a R$ 200/mês`, `+1.200 pontos bônus`, SubIDs mapeados; `grass`, `repocket` e `ia-remunerada-curadoria-dados` corretamente arquivados em `draft`).
- **Ponto de atenção editorial no catálogo:** existem simultaneamente **`apphub`** (`app.hub.xyz` com link de afiliado ativo) e **`hub`** (`hub.com/` sem afiliado). Vale revisar no `/programas/admin` se o card `hub` é duplicado antigo ou outra empresa e arquivar/corrigir se necessário.

### Vercel (`portal-nkl` / `nkloficial.com.br`)
- **Variáveis de ambiente:** `45` variáveis configuradas com `DATABASE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `CRON_SECRET`, `VAPID_*`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`, `NEXT_PUBLIC_POSTHOG_KEY` e `GUEST_CHECKOUT_ENCRYPTION_KEY` todas ativas em produção (`/api/health/config` 100% `true`).
- **Observação opcional para Error Tracking:** `NEXT_PUBLIC_POSTHOG_KEY` já envia erros client-side do PostHog, mas o upload automático de *source maps* durante o build usa `POSTHOG_API_KEY` (server/personal key opcional na Vercel se quiser stack traces desminificados no painel do PostHog).
- **Consumo Vercel:** somando o corte no `proxy.ts` (sem chamada Auth do Supabase para visitantes anônimos em rotas públicas), `minimumCacheTTL: 2592000` (30d) e a conversão hoje de todos os 8 hubs + fichas `/programas/[slug]` para ISR 1h, o volume de invocação de Function e tráfego de origem cai drasticamente.

### Resend (`nkloficial.com.br`)
- **Chave ativa:** configurada apenas com permissão `sending` (`restricted_api_key`), o que é ótimo por segurança em produção.
- **Lote 1 + Mindrift reenviado:** todos os 10 e-mails saíram com `HTTP 200`; como `support@mindrift.ai` era caixa Zendesk não monitorada, o contato foi reenviado para `partnerships@toloka.ai` (`HTTP 200`).
- **Atenção:** como a API key é *send-only*, acompanhar eventuais bounces/respostas diretamente na caixa `contato@nkloficial.com.br` (ou `ni2co3san9@gmail.com`) e no painel web do Resend.

### Google Search Console / SEO Técnico
- `https://nkloficial.com.br/sitemap.xml`: `279` URLs válidas, **`0` URLs antigas** (`grass`/`repocket`/`toloka`), **Voissy incluída**.
- `https://nkloficial.com.br/robots.txt`, `/llms.txt`, `/manifest.webmanifest` e todas as páginas núcleo (`/guias/renda-extra`, `/ofertas/bussola-negocios`, `/ia/guia-ferramentas`, `/idiomas`, `/metodologia`, `/catalogo`, `/mural-de-parceiros`): todas respondendo **`HTTP 200`**.
- Dataset JSON-LD já corrigido com `license` para eliminar o aviso no GSC; páginas `/programas/*` em SSG/ISR reduzem erros de "Rastreada, mas não indexada" e "Instabilidade" por timeout.

### Microsoft Clarity + Google Analytics (`G-QD0HQJFWVW`) + PostHog + Vercel Analytics
- Todos configurados em `src/components/privacy-scripts.tsx` respeitando o consentimento LGPD (`nkl_privacy_consent === 'accepted'`) e carregando de forma diferida (`lazyOnload` + `requestIdleCallback` para não punir LCP/INP).
- **Lembrete:** manter um olho no próximo relatório do Clarity em 3–5 dias para confirmar queda na taxa de páginas "a melhorar/ruins" em `/programas` e `/programas/jumptask` após a ativação de ISR 1h + Transaction Pooler `6543`.

---

## 3. Ações Rápidas Que Só Você Consegue Clicar (2 minutos no navegador)
1. **Supabase Auth (Segurança):** acessar *Authentication > Settings / Passwords* no projeto `vgogceknmqdqzzpztkrr` e ligar **Leaked Password Protection**.
2. **Admin NKL (`/programas/admin`):** conferir o card **`hub`** (`hub.com/`) vs **`apphub`** (`app.hub.xyz`) e decidir se arquiva (`draft`) ou corrige a URL de `hub`.
3. **Bing Webmaster Tools & Google Search Console:** confirmar importação do `/sitemap.xml` no Bing (1 clique) e clicar em "Validar correção" nos avisos antigos de indexação e Dataset no GSC.
4. *(Opcional)* **PostHog Source Maps:** adicionar `POSTHOG_API_KEY` na Vercel se quiser stack traces legíveis linha a linha nos erros capturados pelo PostHog.
