/* Rastreamento do site → dataLayer (GTM). Todo evento passa por este arquivo.
   Mesmo padrão de nomes do site institucional (ver RASTREAMENTO.md).

   PADRÃO DE NOMES (vale para toda página nova)
   - Eventos: snake_case, nomes do GA4 quando existirem
       cta_click      clique em link/botão (CTAs, menu, cliques de saída)
       generate_lead  formulário de cotação enviado com sucesso (conversão)
       phone_click    clique em link de telefone (tel:)
   - cta_id:    português, minúsculo, sem acento, só a-z 0-9 e "_": <área>_<elemento>[_<detalhe>]
                ex.: orcamento_header, orcamento_produto, nav_produtos, saida_instagram_com
   - cta_local: seção onde o clique aconteceu, mesmo formato (ex.: header, menu, hero, rodape).
                Nunca a URL — a página já vai em page_url.
   - page_url:  sempre domínio + caminho, sem parâmetros (UTMs/gclid ficam fora).

   Página/seção nova não precisa de código: components/Rastreamento.tsx mede todo clique em <a>
   e monta cta_id/cta_local sozinho (regras em idCta/localCta). Para fixar um nome, use os
   atributos data-cta-id / data-cta-local no elemento.

   Nada de dado pessoal (nome, telefone digitado, lista de materiais) entra no dataLayer. */

import { ANCORA_ORCAMENTO } from '@/content/orcamento'

type DataLayerItem = Record<string, unknown>

function pushDataLayer(item: DataLayerItem): void {
  try {
    const w = window as unknown as { dataLayer?: DataLayerItem[] }
    ;(w.dataLayer ??= []).push(item)
  } catch {
    // rastreamento nunca pode travar a navegação
  }
}

/** Formato único de identificador: "Cartão de produto: Placa ST" → "cartao_de_produto_placa_st". */
export function slugRastreio(valor: string): string {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

/** Seção do clique; URL ou vazio viram "conteudo" (a página já vai em page_url). */
function localRastreio(local: string): string {
  if (!local || local.startsWith('/') || /^https?:/i.test(local)) return 'conteudo'
  return slugRastreio(local) || 'conteudo'
}

function paginaAtual(): string {
  return window.location.origin + window.location.pathname
}

/* ── Nomes automáticos ─────────────────────────────────── */

/** Nome fixo de alguns blocos (id do HTML → cta_local). O resto usa o próprio id da seção. */
const LOCAIS: Record<string, string> = { hdr: 'header', menu: 'menu', orcamento: 'formulario_orcamento' }

/** Seção do clique: data-cta-local > header/menu/rodapé > id da <section> mais próxima. */
export function localCta(el: Element | null): string {
  if (!el) return 'conteudo'
  const fixo = el.closest('[data-cta-local]')?.getAttribute('data-cta-local')
  if (fixo) return localRastreio(fixo)
  if (el.closest('footer')) return 'rodape'
  const comId = el.closest('#hdr, #menu, #orcamento, section[id]')
  if (comId) return localRastreio(LOCAIS[comId.id] ?? comId.id)
  return 'conteudo'
}

/** Parâmetros do link de cotação (#orcamento?c=...&p=...). */
export function dadosOrcamento(href: string): { contexto: string; produto: string } {
  const q = new URLSearchParams(href.split('?')[1] ?? '')
  return { contexto: q.get('c') ?? '', produto: q.get('p') ?? '' }
}

/**
 * cta_id do link, pelas regras do padrão:
 *   #orcamento?p=...        → orcamento_produto (o produto vai em product_id)
 *   #orcamento?c=Header     → orcamento_header
 *   #secao                  → nav_secao
 *   wa.me / whatsapp        → whatsapp
 *   mailto:                 → email
 *   outro domínio           → saida_<dominio>
 *   página do próprio site  → link_<caminho> (raiz → link_inicio)
 */
export function idCta(href: string, el: Element | null): string {
  const fixo = el?.closest('[data-cta-id]')?.getAttribute('data-cta-id')
  if (fixo) return slugRastreio(fixo) || 'cta_sem_id'

  if (href.startsWith(ANCORA_ORCAMENTO)) {
    const { contexto, produto } = dadosOrcamento(href)
    if (produto) return 'orcamento_produto'
    return `orcamento_${slugRastreio(contexto) || 'link'}`
  }
  if (href.startsWith('mailto:')) return 'email'

  try {
    const u = new URL(href, window.location.href)
    if (/(^|\.)wa\.me$|whatsapp\.com$/.test(u.hostname)) return 'whatsapp'
    if (u.host !== window.location.host) return `saida_${slugRastreio(u.hostname.replace(/^www\./, ''))}`
    if (u.hash) return `nav_${slugRastreio(u.hash)}`
    return `link_${slugRastreio(u.pathname) || 'inicio'}`
  } catch {
    return 'cta_sem_id'
  }
}

/* ── Eventos ───────────────────────────────────────────── */

export function trackCta(id: string, url: string, local: string, label = '', productId = ''): void {
  if (typeof window === 'undefined') return

  let externo = false
  try {
    const u = new URL(url, window.location.href)
    externo = /^https?:$/.test(u.protocol) && u.host !== window.location.host
  } catch {
    /* URL não navegável */
  }

  pushDataLayer({
    event: 'cta_click',
    cta_id: slugRastreio(id) || 'cta_sem_id',
    cta_url: url,
    cta_local: localRastreio(local),
    cta_label: label,
    cta_externo: externo,
    product_id: productId,
    page_url: paginaAtual(),
  })
}

/**
 * Lead confirmado (cotação enviada com sucesso e aceita pelo /api/lead).
 * No GTM: acionador de conversão "Evento personalizado = generate_lead".
 * Só leva identificadores do formulário/botão — nunca dados pessoais.
 */
export function trackLead(data: {
  form_name: string
  form_id?: string
  button_id?: string
  button_section?: string
  product_id?: string
  extra?: Record<string, string | undefined>
}): void {
  if (typeof window === 'undefined') return
  pushDataLayer({
    ...(data.extra ?? {}),
    event: 'generate_lead',
    form_name: data.form_name,
    form_id: data.form_id ?? '',
    cta_id: data.button_id ? slugRastreio(data.button_id) : '',
    cta_local: data.button_section ? localRastreio(data.button_section) : '',
    product_id: data.product_id ?? '',
    page_url: paginaAtual(),
  })
}

/** Clique em telefone (tel:). No GTM: "Evento personalizado = phone_click". */
export function trackPhoneClick(url: string, label = ''): void {
  if (typeof window === 'undefined') return
  pushDataLayer({
    event: 'phone_click',
    click_url: url,
    click_label: label,
    click_type: 'phone',
    page_url: paginaAtual(),
  })
}
