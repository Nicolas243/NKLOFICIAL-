# Links de Afiliados Pendentes (Ferramentas de IA e Clipping)

Este guia centraliza onde criar sua conta oficial de afiliado/indicacao e exatamente em qual arquivo colar cada link no Portal NKL (sem precisar alterar layout nem banco manualmente nos componentes de UI).

## 1. Guia de Ferramentas de IA (`src/lib/ai-tools-catalog.ts`)

Preencha o campo `affiliateUrl` no item correspondente em `src/lib/ai-tools-catalog.ts`:

| Ferramenta | Onde gerar seu link oficial | Observacao |
| --- | --- | --- |
| **Manus AI** | Dentro da sua conta em `https://manus.im/` (menu Referral / Invite) | Gera creditos/comissao por convite |
| **OpusClip** | `https://www.opus.pro/affiliate` | Comissao recorrente por assinaturas indicadas |
| **ElevenLabs** | `https://elevenlabs.io/affiliates` | Comissao recorrente em USD |
| **Lovable** | `https://lovable.dev/` (programa de indicacao / parceiros na conta) | Muito procurado para criar sites com IA |
| **Bolt.new** | `https://bolt.new/` (programa de afiliados StackBlitz/Bolt) | Alternativa forte para sites e apps |
| **Claude (Anthropic)** | Verificar elegibilidade no painel oficial `https://claude.ai/` | Nao possui programa aberto universal para todos os paises; manter URL oficial se indisponivel |

## 2. Clipping de Videos (`src/lib/multi-project-programs.ts` + Supabase `clipping-videos-remunerado`)

Preencha os links nas entradas `clip-whop`, `clip-opusclip` e `clip-clipped` em `src/lib/multi-project-programs.ts` (e opcionalmente `affiliate_url` no registro `clipping-videos-remunerado` do Supabase):

| Plataforma | Onde criar conta e pegar link de afiliado | Modelo |
| --- | --- | --- |
| **Whop (Content Rewards)** | `https://whop.com/affiliates/` + `https://whop.com/discover/c/content-rewards/` | Campanhas de clipping pagando por 1.000 views + afiliados Whop |
| **OpusClip** | `https://www.opus.pro/affiliate` | Ferramenta principal de recortes virais automaticos |
| **Clipped.gg** | `https://clipped.gg/` | Campanhas de cortes para criadores e marcas |

## 3. Ja cadastrados e ativos no Supabase

- **Goodwall (`goodwall`)**: `https://goodwall.onelink.me/45N9/804s7svp`
- **Mercor (`mercor`)**: `https://t.mercor.com/uyTVFs`
