# Voissy — Checklist Rapido Pos-Deploy (Piloto 30 Dias)

## Dados da Parceria
- **Plataforma:** Voissy (`slug = voissy`)
- **Status comercial:** `affiliate_pilot` (`NKL Aprova`)
- **Comissao acordada:** EUR 0,60 por cadastro valido no Brasil com e-mail confirmado (DOI), sem taxa fixa
- **Estimativa mensal exibida:** `R$ 50 a R$ 200/mês`
- **Tag promocional normal:** `+1.200 pontos bônus` + instrucao explicita no card e na ficha para confirmar o e-mail (DOI) e liberar o bonus
- **Link oficial base (template path SubID):** `https://voissy.com/blogging-v2/6B2160B2C8ACA/{subid}/pt_BR`
- **Parametro de rastreamento:** `{subid}` embutido no path (`/blogging-v2/.../{subid}/pt_BR`)

## Mapeamento Oficial de SubIDs por Posicionamento
| Posicionamento | Codigo (`placement`) | `subid` configurado | URL final gerada | Rota limpa interna (`/go`) |
| --- | --- | --- | --- | --- |
| Pesquisas Remuneradas | `renda_extra_pesquisas` | `nkl_pesquisas` | `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_pesquisas/pt_BR` | `/api/programs/go/voissy?placement=renda_extra_pesquisas` |
| Trilha de Iniciantes | `trilha_iniciantes` | `nkl_iniciantes` | `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_iniciantes/pt_BR` | `/api/programs/go/voissy?placement=trilha_iniciantes` |
| Catalogo Geral Renda Extra | `renda_extra_catalogo` | `nkl_catalogo` | `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_catalogo/pt_BR` | `/api/programs/go/voissy?placement=renda_extra_catalogo` |
| Ficha da Plataforma | `renda_extra_ficha` | `nkl_ficha` | `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_ficha/pt_BR` | `/api/programs/go/voissy?placement=renda_extra_ficha` |

## Checklist de Validacao Antes de Enviar os Links para o Parceiro
1. **Conferir Painel Admin (`/programas/admin`):**
   - Confirmar que a Voissy aparece no filtro **Comercial / Pagando** -> **NKL Aprova** com comissao `EUR 0,60 / DOI`.
   - Confirmar que `affiliate_url` esta configurado como `https://voissy.com/blogging-v2/6B2160B2C8ACA/{subid}/pt_BR`.
   - Confirmar que os 4 `placement_subids` estao preenchidos (`nkl_pesquisas`, `nkl_iniciantes`, `nkl_catalogo`, `nkl_ficha`).
2. **Validar Vitrine nos Espacos Estrategicos:**
   - Abrir `/programas/pesquisas-remuneradas` e verificar Voissy no topo com badge `NKL Aprova`, estimativa `R$ 50 a R$ 200/mês`, tag `+1.200 pontos bônus`, aviso de confirmacao de e-mail (DOI) e URL `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_pesquisas/pt_BR`.
   - Abrir `/programas/iniciantes` e verificar Voissy no topo da Trilha de Iniciantes com URL `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_iniciantes/pt_BR`.
   - Abrir `/programas/voissy` e validar ficha completa, tag `+1.200 pontos bônus` e CTA `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_ficha/pt_BR`.
   - Abrir `/programas` e confirmar CTA `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_catalogo/pt_BR`.
3. **Validar Rastreamento de Cliques e Redirecionamento:**
   - Acessar `https://nkloficial.com.br/api/programs/go/voissy?placement=renda_extra_pesquisas` e confirmar `HTTP 302` para `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_pesquisas/pt_BR`.
   - Acessar `https://nkloficial.com.br/api/programs/go/voissy?placement=trilha_iniciantes` e confirmar `HTTP 302` para `https://voissy.com/blogging-v2/6B2160B2C8ACA/nkl_iniciantes/pt_BR`.
   - Recarregar `/programas/admin` e confirmar incremento imediato nos contadores **30 dias**, **Total** e pills de `placement` / `subid` da Voissy.
4. **Enviar Links de Producao / SubIDs ao Contato da Voissy:**
   - Caso queira compartilhar os redirecionamentos curtos do proprio portal (ex.: para WhatsApp, PDF v2 ou Threads), usar `/api/programs/go/voissy?placement=renda_extra_pesquisas` e `/api/programs/go/voissy?placement=trilha_iniciantes`.
5. **Revisao ao Fim dos 30 Dias:**
   - Comparar o breakdown no `/programas/admin` entre `nkl_pesquisas` e `nkl_iniciantes` versus cadastros DOI confirmados na conta da Voissy; se rentavel, promover o status no Admin de `affiliate_pilot` para `affiliate_active` ou negociar destaque fixo `sponsored_paid`.
