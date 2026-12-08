# Rastreamento — site Fast Atacado

Mesmo padrão do site institucional (repositório `site-empresa-desenvolvimento`, arquivo `RASTREAMENTO.md`).

Container: **GTM-M2BPC3G** (o mesmo do institucional), instalado num lugar só: `lib/gtm.ts`, no `<head>` do
layout raiz (`app/_raiz.tsx`). Vale para todas as páginas, inclusive páginas novas, `/es` e as políticas.
**Não colar snippet do GTM/gtag em página nenhuma.**
Consent Mode v2: padrão `denied`; o `gtm.js` só baixa depois que o visitante aceita os cookies
(aviso em `components/AvisoCookies.tsx`, também no layout raiz). Mesma chave do institucional (`cookie_consent_choice`).

Para separar atacado de institucional nos relatórios: filtrar por hostname / `page_url`.

## Página nova já nasce rastreada

- O GTM e o aviso de cookies vêm do layout raiz.
- `components/Rastreamento.tsx` (layout raiz) mede **todo clique em `<a>`** e monta `cta_id`/`cta_local` sozinho.
- Para fixar um nome: `data-cta-id="..."` no link e/ou `data-cta-local="..."` no bloco.
- Seção nova: dar `id` à `<section>` (vira o `cta_local`).
- Todo `dataLayer.push` passa por `lib/rastreamento.ts`. Não fazer push direto em componente nem usar eventos `gtm.*`.

## Padrão de nomes

| O quê | Regra | Exemplo |
|---|---|---|
| Evento | snake_case; nome do GA4 quando existir | `cta_click`, `generate_lead` |
| `cta_id` | português, minúsculo, sem acento, `a-z 0-9 _`, `<área>_<elemento>[_<detalhe>]` | `orcamento_header` |
| `cta_local` | seção da página, mesmo formato; nunca URL (sem seção → `conteudo`) | `hero`, `produtos`, `rodape` |
| `page_url` | domínio + caminho, sem parâmetros | `https://…/es` |

### `cta_id` automático

| Link | `cta_id` |
|---|---|
| cotação de produto (`#orcamento?p=…`) | `orcamento_produto` (+ `product_id` = produto) |
| outros botões de cotação (`#orcamento?c=Header`) | `orcamento_<contexto>`: `orcamento_header`, `orcamento_menu`, `orcamento_hero`, `orcamento_banner_principal`, `orcamento_rodape`, `orcamento_sobre_a_fast`, `orcamento_fale_com_a_fast`, `orcamento_perguntas_frequentes`, `orcamento_como_comprar_enviar_lista`… |
| âncora da página (`#produtos`) | `nav_produtos` |
| página do próprio site | `link_<caminho>` (ex.: `link_politicas_cookies`, `link_es`, `link_inicio`) |
| outro domínio | `saida_<domínio>` (ex.: `saida_instagram_com`) |
| WhatsApp / e-mail | `whatsapp` / `email` |

### `cta_local`

`header`, `menu`, `hero`, `banner`, `indice_catalogo`, `produtos`, `tecnico`, `como_comprar`, `sobre`, `cds`, `contato`,
`perguntas`, `rodape`, `formulario_orcamento`; fora disso, `conteudo`.

## Eventos

| Evento | Quando | Parâmetros |
|---|---|---|
| `cta_click` | clique em link/botão | `cta_id`, `cta_url`, `cta_local`, `cta_label`, `cta_externo`, `product_id`, `page_url` |
| `generate_lead` | cotação enviada com sucesso (conversão) | `form_name = atacado`, `form_id = contactForm`, `cta_id`/`cta_local` do botão que abriu o formulário, `product_id`, `motivo`, `page_url` |
| `phone_click` | clique em link `tel:` | `click_url`, `click_label`, `click_type`, `page_url` |
| `consent_default` / `consent_update` | estado do consentimento | `consent` |

`motivo`: `obra_propria`, `obra_de_cliente_construtora_ou_instalador`, `revenda`, `outro`.
Nenhum dado pessoal (nome, telefone, lista de materiais) vai para o dataLayer.

## De-para (dezembro/2026)

| Antes | Agora | O que mudar no container |
|---|---|---|
| sem GTM no site | GTM-M2BPC3G em todas as páginas | conferir que as tags de conversão do institucional não disparam por engano no atacado (filtrar hostname onde precisar) |
| `lead_atacado` (com `motivo` em texto livre) | `generate_lead` com `form_name = atacado` | acionador de conversão do atacado: "Evento personalizado = `generate_lead`" **e** `form_name` igual a `atacado` |
