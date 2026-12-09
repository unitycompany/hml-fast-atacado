/**
 * Carrinho do pedido de revenda.
 *
 * Fica no localStorage para não se perder se a pessoa fechar o formulário,
 * navegar pelo catálogo e voltar. Quem muda o carrinho avisa a página com o
 * evento `pedido:mudou`, e o contador do header se atualiza.
 */
import { COMPLEMENTOS, PERFIS_MAXSTEEL, PLACO_GRUPOS, VERTEX_ACESSORIOS } from '@/content/catalogo'

export const UNIDADES = ['Pallet fechado', 'Caixa fechada'] as const
export type Unidade = (typeof UNIDADES)[number]
export type Item = { produto: string; quantidade: number; unidade: Unidade }

const CHAVE = 'fast-atacado-pedido'
const EVENTO = 'pedido:mudou'

/** Produtos que dá para escolher no formulário, agrupados como no catálogo. */
export const GRUPOS_PEDIDO: { titulo: string; produtos: string[] }[] = [
  { titulo: 'Placas Placo', produtos: PLACO_GRUPOS.flatMap((g) => g.produtos.map((p) => p.nome)) },
  { titulo: 'Perfis Max Steel', produtos: PERFIS_MAXSTEEL.produtos.map((p) => p.nome) },
  ...COMPLEMENTOS.map((g) => ({ titulo: g.titulo, produtos: g.produtos.map((p) => p.nome) })),
  { titulo: VERTEX_ACESSORIOS.titulo, produtos: VERTEX_ACESSORIOS.produtos.map((p) => p.nome) },
]

/** Foto do produto no catálogo, para a miniatura do item no carrinho. */
const FOTOS = new Map(
  [...PLACO_GRUPOS.flatMap((g) => g.produtos), ...PERFIS_MAXSTEEL.produtos, ...COMPLEMENTOS.flatMap((g) => g.produtos), ...VERTEX_ACESSORIOS.produtos]
    .filter((p) => p.img)
    .map((p) => [p.nome, p.img as string]),
)
export function fotoProduto(produto: string): string | undefined {
  return FOTOS.get(produto)
}

/**
 * Unidade de atacado de cada produto — fixa, o revendedor não escolhe.
 * Regra do time de atacado (09/12/2026): só vêm em pallet os perfis, as placas
 * e as massas (em saco ou em balde). Todo o resto sai em caixa.
 */
const EM_PALLET = new Set([
  ...PLACO_GRUPOS.flatMap((g) => g.produtos.map((p) => p.nome)),
  ...PERFIS_MAXSTEEL.produtos.map((p) => p.nome),
  ...COMPLEMENTOS.flatMap((g) => g.produtos).filter((p) => /massa|basecoat/i.test(p.nome)).map((p) => p.nome),
])
export function unidadeDoProduto(produto: string): Unidade {
  return EM_PALLET.has(produto) ? 'Pallet fechado' : 'Caixa fechada'
}

export function lerPedido(): Item[] {
  try {
    const bruto = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    if (!Array.isArray(bruto)) return []
    return bruto
      .filter((i) => i && typeof i.produto === 'string')
      // a unidade vem sempre da regra, mesmo em carrinhos salvos antes dela
      .map((i) => ({ produto: i.produto, unidade: unidadeDoProduto(i.produto), quantidade: Math.max(1, Math.min(999, Number(i.quantidade) || 1)) }))
  } catch {
    return []
  }
}

export function salvarPedido(itens: Item[]) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(itens))
  } catch {
    /* navegação privada sem storage: o carrinho vale só para esta visita */
  }
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: itens }))
}

export function aoMudarPedido(fn: (itens: Item[]) => void): () => void {
  const ouvir = (e: Event) => fn((e as CustomEvent<Item[]>).detail ?? lerPedido())
  const doStorage = (e: StorageEvent) => { if (e.key === CHAVE) fn(lerPedido()) }
  window.addEventListener(EVENTO, ouvir)
  window.addEventListener('storage', doStorage)
  return () => {
    window.removeEventListener(EVENTO, ouvir)
    window.removeEventListener('storage', doStorage)
  }
}

/** Texto do pedido para o card do CRM, uma linha por item. */
export function textoPedido(itens: Item[], observacoes: string): string {
  const linhas = itens.map((i) => `- ${i.quantidade} × ${i.unidade} — ${i.produto}`)
  if (observacoes) linhas.push(itens.length ? `\nObservações: ${observacoes}` : observacoes)
  return linhas.join('\n')
}
