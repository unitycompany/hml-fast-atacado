/**
 * Carrinho do pedido de revenda.
 *
 * Fica no localStorage para não se perder se a pessoa fechar o formulário,
 * navegar pelo catálogo e voltar. Quem muda o carrinho avisa a página com o
 * evento `pedido:mudou`, e o contador do header se atualiza.
 *
 * Cada item é o produto exato que vai para o pedido: quando o produto tem
 * espessura, tamanho, medida ou linha diferentes, o revendedor escolhe ali
 * mesmo (ex.: Guia drywall G48 · Normatizado), em vez de escrever nas
 * observações. Pedido do time de atacado em 09/12/2026: o revendedor já chega
 * sabendo o produto certo.
 */
import { COMPLEMENTOS, PERFIS_MAXSTEEL, PLACO_GRUPOS, VERTEX_ACESSORIOS, VERTEX_TECNICO, type Produto } from '@/content/catalogo'

export const UNIDADES = ['Pallet fechado', 'Caixa fechada'] as const
export type Unidade = (typeof UNIDADES)[number]
export type Item = {
  id: string
  produto: string
  /** escolha por característica (rótulo do eixo → valor), ex.: { Medida: 'G48', Linha: 'Normatizado' } */
  opcoes: Record<string, string>
  quantidade: number
  unidade: Unidade
}

/** Uma característica que muda o produto: espessura, tamanho, medida, linha… */
export type Eixo = { rotulo: string; valores: { valor: string; rotulo: string }[] }

const CHAVE = 'fast-atacado-pedido'
const EVENTO = 'pedido:mudou'

const TODOS: Produto[] = [
  ...PLACO_GRUPOS.flatMap((g) => g.produtos),
  ...PERFIS_MAXSTEEL.produtos,
  ...COMPLEMENTOS.flatMap((g) => g.produtos),
  ...VERTEX_ACESSORIOS.produtos,
]
const PLACAS = new Set(PLACO_GRUPOS.flatMap((g) => g.produtos.map((p) => p.nome)))
const PERFIS = new Set(PERFIS_MAXSTEEL.produtos.map((p) => p.nome))

/** Produtos que dá para escolher no formulário, agrupados como no catálogo. */
export const GRUPOS_PEDIDO: { titulo: string; produtos: string[] }[] = [
  { titulo: 'Placas Placo', produtos: [...PLACAS] },
  { titulo: 'Perfis Max Steel', produtos: [...PERFIS] },
  ...COMPLEMENTOS.map((g) => ({ titulo: g.titulo, produtos: g.produtos.map((p) => p.nome) })),
  { titulo: VERTEX_ACESSORIOS.titulo, produtos: VERTEX_ACESSORIOS.produtos.map((p) => p.nome) },
]

/** Foto do produto no catálogo, para a miniatura do item no carrinho. */
const FOTOS = new Map(TODOS.filter((p) => p.img).map((p) => [p.nome, p.img as string]))
export function fotoProduto(produto: string): string | undefined {
  return FOTOS.get(produto)
}

/**
 * Unidade de atacado de cada produto — fixa, o revendedor não escolhe.
 * Regra do time de atacado (09/12/2026): só vêm em pallet os perfis, as placas
 * e as massas (em saco ou em balde). Todo o resto sai em caixa.
 */
const EM_PALLET = new Set([
  ...PLACAS,
  ...PERFIS,
  ...COMPLEMENTOS.flatMap((g) => g.produtos).filter((p) => /massa|basecoat/i.test(p.nome)).map((p) => p.nome),
])
export function unidadeDoProduto(produto: string): Unidade {
  return EM_PALLET.has(produto) ? 'Pallet fechado' : 'Caixa fechada'
}

/* ---------- características de cada produto (tiradas do próprio catálogo) ---------- */

const lista = (valores: string[]) => valores.map((v) => ({ valor: v, rotulo: v }))

/** Placas: "12,5 · 15 mm  •  1.200 x 1.800/2.400/3.000 mm  •  cor cinza" → espessura e tamanho. */
function eixosPlaca(medidas = ''): Eixo[] {
  const [esp = '', tam = ''] = medidas.split('•').map((s) => s.trim())
  const espessuras = esp.replace(/mm/i, '').split('·').map((s) => `${s.trim()} mm`).filter((s) => /\d/.test(s))
  const [larg = '', comps = ''] = tam.replace(/mm/i, '').split(/\s+x\s+/i).map((s) => s.trim())
  const tamanhos = comps.split('/').map((c) => `${larg} × ${c.trim()} mm`).filter(() => !!larg)
  const eixos: Eixo[] = []
  if (espessuras.length) eixos.push({ rotulo: 'Espessura', valores: lista(espessuras) })
  if (tamanhos.length) eixos.push({ rotulo: 'Tamanho', valores: lista(tamanhos) })
  return eixos
}

/** Perfis: G48/G70/G90 (guia) ou M48/M70/M90 (montante) e a linha, com galvanização e espessura do aço. */
function eixosPerfil(nome: string): Eixo[] {
  const letra = /guia/i.test(nome) ? 'G' : 'M'
  const medidas = [48, 70, 90].map((mm) => ({ valor: `${letra}${mm}`, rotulo: `${letra}${mm} (${mm} mm)` }))
  const linhas = VERTEX_TECNICO.flatMap((tab) => {
    const l = tab.linhas.find(([d]) => d.toLowerCase().startsWith(nome.toLowerCase()))
    return l ? [{ valor: tab.titulo, rotulo: `${tab.titulo} · ${l[1]} · ${l[2]}` }] : []
  })
  return [{ rotulo: 'Medida', valores: medidas }, ...(linhas.length > 1 ? [{ rotulo: 'Linha', valores: linhas }] : [])]
}

const EIXOS_EXTRAS: Record<string, Eixo[]> = {
  'Fita Vertex R131': [{ rotulo: 'Largura', valores: ['50', '100', '200', '250'].map((l) => ({ valor: `${l} mm`, rotulo: `${l} mm × 50 m` })) }],
}

const EIXOS = new Map<string, Eixo[]>(
  TODOS.map((p) => [
    p.nome,
    PLACAS.has(p.nome) ? eixosPlaca(p.medidas) : PERFIS.has(p.nome) ? eixosPerfil(p.nome) : EIXOS_EXTRAS[p.nome] ?? [],
  ]),
)
export function eixosDoProduto(produto: string): Eixo[] {
  return EIXOS.get(produto) ?? []
}

/** Preenche sozinho o que só tem uma opção (ex.: LEV 600 só existe em 12,5 mm). */
function completar(produto: string, opcoes: Record<string, string>): Record<string, string> {
  const r: Record<string, string> = {}
  for (const e of eixosDoProduto(produto)) {
    const atual = opcoes[e.rotulo]
    if (atual && e.valores.some((v) => v.valor === atual)) r[e.rotulo] = atual
    else if (e.valores.length === 1) r[e.rotulo] = e.valores[0].valor
  }
  return r
}

/** Características que ainda faltam escolher neste item. */
export function faltando(item: Item): string[] {
  return eixosDoProduto(item.produto).filter((e) => !item.opcoes[e.rotulo]).map((e) => e.rotulo)
}

/** Nome completo do item, ex.: "Guia drywall G48 · Normatizado" ou "Placa ST 12,5 mm · 1.200 × 2.400 mm". */
export function nomeItem(item: Pick<Item, 'produto' | 'opcoes'>): string {
  const partes = eixosDoProduto(item.produto).map((e) => item.opcoes[e.rotulo]).filter(Boolean)
  return partes.length ? `${item.produto} ${partes.join(' · ')}` : item.produto
}

const mesmaEscolha = (a: Item, b: Item) =>
  a.produto === b.produto && eixosDoProduto(a.produto).every((e) => a.opcoes[e.rotulo] === b.opcoes[e.rotulo])

let seq = 0
const novoId = () => `i${Date.now().toString(36)}${(seq++).toString(36)}`

export function novoItem(produto: string): Item {
  return { id: novoId(), produto, opcoes: completar(produto, {}), quantidade: 1, unidade: unidadeDoProduto(produto) }
}

/**
 * Junta itens iguais (mesmo produto e mesmas escolhas) somando a quantidade.
 * Itens ainda sem escolha completa ficam separados.
 */
export function juntar(itens: Item[]): Item[] {
  const r: Item[] = []
  for (const i of itens) {
    const igual = faltando(i).length ? undefined : r.find((o) => !faltando(o).length && mesmaEscolha(o, i))
    if (igual) igual.quantidade = Math.min(999, igual.quantidade + i.quantidade)
    else r.push({ ...i })
  }
  return r
}

export function lerPedido(): Item[] {
  try {
    const bruto = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    if (!Array.isArray(bruto)) return []
    return bruto
      .filter((i) => i && typeof i.produto === 'string')
      // unidade e escolhas sempre conferidas pela regra atual, mesmo em carrinhos salvos antes dela
      .map((i) => ({
        id: typeof i.id === 'string' ? i.id : novoId(),
        produto: i.produto,
        opcoes: completar(i.produto, i.opcoes && typeof i.opcoes === 'object' ? i.opcoes : {}),
        unidade: unidadeDoProduto(i.produto),
        quantidade: Math.max(1, Math.min(999, Number(i.quantidade) || 1)),
      }))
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
  const linhas = itens.map((i) => `- ${i.quantidade} × ${i.unidade} — ${nomeItem(i)}`)
  if (observacoes) linhas.push(itens.length ? `\nObservações: ${observacoes}` : observacoes)
  return linhas.join('\n')
}
