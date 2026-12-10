/**
 * Conteúdo editável pelo CMS FAST.
 *
 * `CAMPOS` é a lista de campos que o CMS mostra no painel (servida em /api/cms-campos); o valor
 * padrão de cada campo é o conteúdo atual do código. `montarConteudo` junta o que veio do CMS
 * com esses padrões: campo que ninguém alterou no CMS continua exatamente como no código.
 *
 * Espanhol: os textos passam por t() nos componentes. Se a equipe preencher a versão em
 * espanhol no CMS, ela vale; senão, vale a tradução do código (i18n/es) do texto em português.
 *
 * Para tornar outra parte do site editável: acrescente o campo aqui, use-o pelo useConteudo()
 * no componente e clique em "Atualizar campos do site" no CMS.
 */
import {
  ALCANCE,
  COMPLEMENTOS,
  PERFIS_MAXSTEEL,
  PLACO_GRUPOS,
  VERTEX_ACESSORIOS,
  slugProduto,
  type Produto,
} from './catalogo'

/* ---------- formato do schema (o mesmo que o CMS valida) ---------- */

type Foto = { media_id: number | null; url: string; alt: string }
type Opcao = { value: string; label: string }
type CampoBase = { key: string; label: string; help?: string; max?: number; translate?: boolean }
type CampoSimples =
  | (CampoBase & { type: 'text' | 'textarea' | 'hidden'; default: string })
  | (CampoBase & { type: 'select'; options: Opcao[]; default: string })
  | (CampoBase & { type: 'image'; default: Foto })
type SemPadrao<T> = T extends unknown ? Omit<T, 'default'> & { default?: undefined } : never
type CampoItem = SemPadrao<CampoSimples>
type CampoLista = CampoBase & {
  type: 'list'; item_label: string; item_title: string; max_items: number
  fields: CampoItem[]; default: Record<string, unknown>[]
}
type Campo = CampoSimples | CampoLista
type Secao = { key: string; label: string; help?: string; fields: Campo[] }

const texto = (key: string, label: string, valor: string, extra: Partial<CampoBase> = {}): Campo =>
  ({ key, label, type: 'text', translate: true, default: valor, ...extra })
const paragrafo = (key: string, label: string, valor: string, extra: Partial<CampoBase> = {}): Campo =>
  ({ key, label, type: 'textarea', translate: true, default: valor, ...extra })
const foto = (key: string, label: string, url: string, alt: string): Campo =>
  ({ key, label, type: 'image', default: { media_id: null, url, alt } })

/* ---------- produtos ---------- */

export type Categoria = { id: string; ancora: string; rotulo: string; apoio: string }

export const CATEGORIAS: Categoria[] = [
  { id: 'placas', ancora: '#placo', rotulo: 'Placas Placo',
    apoio: 'Placa de drywall para parede, forro e fachada: todas as linhas Placo (ST, RU, RF, Performa e Glasroc X) nos nossos Centros de Distribuição.' },
  { id: 'perfis', ancora: '#perfis', rotulo: 'Perfis Max Steel', apoio: PERFIS_MAXSTEEL.apoio },
  { id: 'vertex', ancora: '#vertex', rotulo: 'Acabamento Vertex', apoio: VERTEX_ACESSORIOS.apoio },
  { id: 'massas', ancora: '#complementos', rotulo: 'Massas e fitas', apoio: COMPLEMENTOS[0].apoio },
  { id: 'isolamento', ancora: '#isolamento', rotulo: 'Isolamento', apoio: COMPLEMENTOS[1].apoio },
]

/** Catálogo do código, na ordem da página. Cada produto guarda o modelo 3D dele. */
const CATALOGO: { cat: string; p: Produto }[] = [
  ...PLACO_GRUPOS.flatMap((g) => g.produtos.map((p) => ({ cat: 'placas', p }))),
  ...PERFIS_MAXSTEEL.produtos.map((p) => ({ cat: 'perfis', p })),
  ...VERTEX_ACESSORIOS.produtos.map((p) => ({ cat: 'vertex', p })),
  ...COMPLEMENTOS[0].produtos.map((p) => ({ cat: 'massas', p })),
  ...COMPLEMENTOS[1].produtos.map((p) => ({ cat: 'isolamento', p })),
]
const DO_CODIGO = new Map(CATALOGO.map((x) => [slugProduto(x.p.nome), x]))

const itemDoProduto = ({ cat, p }: { cat: string; p: Produto }) => ({
  ref: slugProduto(p.nome), categoria: cat, nome: p.nome, tag: p.tag, descricao: p.descricao,
  medidas: p.medidas ?? '', foto: { media_id: null, url: p.img ?? '', alt: p.alt ?? '' },
})

/* ---------- sobre a Fast ---------- */

const SOBRE = {
  eyebrow: 'Sobre a Fast',
  titulo: 'Quem está por trás do seu fornecimento',
  lead: 'No atacado, sua empresa compra de quem vive a obra seca todos os dias: marca forte, fábrica própria, estoque no país todo e suporte técnico.',
  fachada_foto: { media_id: null, url: '/img/sobre-fachada.webp', alt: 'Fachada de uma loja Fast Sistemas Construtivos' },
  fachada_titulo: 'Pioneira em sistemas construtivos a seco no Brasil.',
  volume1_numero: '+1,1 mi m²', volume1_texto: 'de placas vendidas por mês',
  volume2_numero: '+370 mil', volume2_texto: 'perfis vendidos por mês',
  clientes_rotulo: 'Alcance', clientes_numero: ALCANCE.numero, clientes_texto: 'Clientes atendidos no Brasil',
  clientes_rodape: 'Cotação feita pelo nosso time de atacado',
  cds_rotulo: 'Logística nacional', cds_texto: 'Centros de Distribuição',
  loja_foto: { media_id: null, url: '/img/sobre-loja.webp', alt: 'Loja Fast com fachada de drywall, steel frame e ferramentas' },
  loja_numero: '+45', loja_texto: 'unidades em 16 estados',
  fabrica_foto: { media_id: null, url: '/img/sobre-fabrica.webp', alt: 'Linha de perfiladeiras da fábrica de perfis Max Steel' },
  fabrica_titulo: 'Perfis de fábrica própria',
  fabrica_texto: 'A Max Steel produz os perfis de drywall e steel frame com aço nacional, 100% normatizados.',
  time_foto: { media_id: null, url: '/img/sobre-rede.webp', alt: 'Convenção da rede Fast com franqueados e equipe' },
  time_titulo: 'Um time que entende de obra seca',
  time_texto: 'Orientação para especificar o material certo para cada projeto.',
  cta_titulo: 'Compre direto de quem é referência em construção a seco.',
  cta_texto: 'Mande a lista da obra e o nosso time de atacado entra em contato com a cotação.',
  cta_botao: 'Cotar no atacado',
}

/* ---------- lista de campos que o CMS mostra ---------- */

export const CAMPOS: { version: 1; sections: Secao[] } = {
  version: 1,
  sections: [
    {
      key: 'produtos', label: 'Produtos',
      help: 'Catálogo do atacado: textos da seção e cada produto. Trocar a foto de um produto mostra a foto no lugar do desenho 3D.',
      fields: [
        texto('eyebrow', 'Chamada acima do título', 'Produtos do atacado', { max: 60 }),
        texto('titulo', 'Título', 'Placas de drywall, perfis e complementos no atacado', { max: 120 }),
        paragrafo('lead', 'Texto de apoio', 'Placas de gesso acartonado, guia e montante para drywall, perfis para steel frame, massa, fita telada, lã de vidro e lã de rocha. Escolha a categoria e peça a sua cotação.', { max: 400 }),
        ...CATEGORIAS.map((c) => paragrafo(`apoio_${c.id}`, `Texto da categoria ${c.rotulo}`, c.apoio, { max: 300 })),
        {
          key: 'itens', label: 'Produtos', type: 'list', item_label: 'Produto', item_title: 'nome', max_items: 150,
          help: 'A ordem da lista é a ordem no site. Remover tira o produto do site.',
          fields: [
            { key: 'ref', label: 'Referência', type: 'hidden' },
            { key: 'categoria', label: 'Categoria', type: 'select', options: CATEGORIAS.map((c) => ({ value: c.id, label: c.rotulo })) },
            { key: 'nome', label: 'Nome', type: 'text', translate: true, max: 80 },
            { key: 'tag', label: 'Etiqueta (linha ou marca)', type: 'text', translate: true, max: 40 },
            { key: 'descricao', label: 'Descrição', type: 'textarea', translate: true, max: 400 },
            { key: 'medidas', label: 'Medidas', type: 'text', translate: true, max: 160 },
            { key: 'foto', label: 'Foto', type: 'image' },
          ],
          default: CATALOGO.map(itemDoProduto),
        },
        texto('faixa_selo', 'Faixa de volume: selo', 'Atacado Fast', { max: 40 }),
        texto('faixa_titulo', 'Faixa de volume: título', 'Precisa de volume para a obra inteira?', { max: 100 }),
        paragrafo('faixa_texto', 'Faixa de volume: texto', 'Fale com o time do atacado e receba condições comerciais para o seu projeto.', { max: 240 }),
        texto('faixa_botao', 'Faixa de volume: botão', 'Falar com o atacado', { max: 40 }),
      ],
    },
    {
      key: 'sobre', label: 'Sobre a Fast',
      help: 'Textos, números e fotos da seção "Sobre a Fast".',
      fields: [
        texto('eyebrow', 'Chamada acima do título', SOBRE.eyebrow, { max: 60 }),
        texto('titulo', 'Título', SOBRE.titulo, { max: 120 }),
        paragrafo('lead', 'Texto de apoio', SOBRE.lead, { max: 400 }),
        foto('fachada_foto', 'Destaque principal: foto', SOBRE.fachada_foto.url, SOBRE.fachada_foto.alt),
        texto('fachada_titulo', 'Destaque principal: título', SOBRE.fachada_titulo, { max: 120 }),
        texto('volume1_numero', 'Volume 1: número', SOBRE.volume1_numero, { max: 20 }),
        texto('volume1_texto', 'Volume 1: texto', SOBRE.volume1_texto, { max: 60 }),
        texto('volume2_numero', 'Volume 2: número', SOBRE.volume2_numero, { max: 20 }),
        texto('volume2_texto', 'Volume 2: texto', SOBRE.volume2_texto, { max: 60 }),
        texto('clientes_rotulo', 'Clientes: rótulo', SOBRE.clientes_rotulo, { max: 40 }),
        texto('clientes_numero', 'Clientes: número', SOBRE.clientes_numero, { max: 12, translate: false, help: 'Ex.: +820. O número conta ao aparecer na tela.' }),
        texto('clientes_texto', 'Clientes: texto', SOBRE.clientes_texto, { max: 60 }),
        texto('clientes_rodape', 'Clientes: rodapé', SOBRE.clientes_rodape, { max: 80 }),
        texto('cds_rotulo', 'Centros de Distribuição: rótulo', SOBRE.cds_rotulo, { max: 40 }),
        texto('cds_texto', 'Centros de Distribuição: texto', SOBRE.cds_texto, { max: 60, help: 'O número e as cidades vêm da lista de Centros de Distribuição.' }),
        foto('loja_foto', 'Unidades: foto', SOBRE.loja_foto.url, SOBRE.loja_foto.alt),
        texto('loja_numero', 'Unidades: número', SOBRE.loja_numero, { max: 12, translate: false, help: 'Ex.: +45.' }),
        texto('loja_texto', 'Unidades: texto', SOBRE.loja_texto, { max: 60 }),
        foto('fabrica_foto', 'Fábrica: foto', SOBRE.fabrica_foto.url, SOBRE.fabrica_foto.alt),
        texto('fabrica_titulo', 'Fábrica: título', SOBRE.fabrica_titulo, { max: 80 }),
        paragrafo('fabrica_texto', 'Fábrica: texto', SOBRE.fabrica_texto, { max: 240 }),
        foto('time_foto', 'Time: foto', SOBRE.time_foto.url, SOBRE.time_foto.alt),
        texto('time_titulo', 'Time: título', SOBRE.time_titulo, { max: 80 }),
        paragrafo('time_texto', 'Time: texto', SOBRE.time_texto, { max: 240 }),
        texto('cta_titulo', 'Chamada final: título', SOBRE.cta_titulo, { max: 120 }),
        paragrafo('cta_texto', 'Chamada final: texto', SOBRE.cta_texto, { max: 240 }),
        texto('cta_botao', 'Chamada final: botão', SOBRE.cta_botao, { max: 40 }),
      ],
    },
  ],
}

/* ---------- junção do CMS com o código ---------- */

export type CmsPagina = { pt: Record<string, Record<string, unknown>>; es: Record<string, Record<string, unknown>> }
export type FotoPronta = { url: string; alt: string }
export type ProdutoPronto = { cat: string; p: Produto }
export type Conteudo = {
  produtos: Record<string, string>
  /** produtos do catálogo, na ordem do site */
  itens: ProdutoPronto[]
  sobre: Record<string, string> & Record<`${string}_foto`, FotoPronta>
}

const ehTexto = (v: unknown): v is string => typeof v === 'string'
const ehObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Foto vinda do CMS: { url, alt } (a API já troca a foto da biblioteca pelo endereço público). */
function fotoPronta(valor: unknown, padrao: Foto): FotoPronta {
  if (ehObjeto(valor) && ehTexto(valor.url) && valor.url) return { url: valor.url, alt: ehTexto(valor.alt) ? valor.alt : padrao.alt }
  return { url: padrao.url, alt: ehObjeto(valor) && ehTexto(valor.alt) && valor.alt ? valor.alt : padrao.alt }
}

/** Texto: espanhol do CMS > português do CMS > padrão do código. O t() do componente traduz o resto. */
function textoPronto(pt: unknown, es: unknown, padrao: string, idioma: 'pt' | 'es') {
  if (idioma === 'es' && ehTexto(es) && es.trim()) return es
  return ehTexto(pt) ? pt : padrao
}

function secao(sec: Secao, cms: CmsPagina | null, idioma: 'pt' | 'es') {
  const pt = ehObjeto(cms?.pt?.[sec.key]) ? cms!.pt[sec.key] : {}
  const es = ehObjeto(cms?.es?.[sec.key]) ? cms!.es[sec.key] : {}
  const saida: Record<string, unknown> = {}
  for (const campo of sec.fields) {
    if (campo.type === 'image') saida[campo.key] = fotoPronta(pt[campo.key], campo.default)
    else if (campo.type !== 'list') saida[campo.key] = textoPronto(pt[campo.key], es[campo.key], campo.default, idioma)
  }
  return { saida, pt, es }
}

/** Produtos da lista do CMS, cada um com o modelo 3D do código quando a foto não foi trocada. */
function produtosProntos(lista: unknown, listaEs: unknown, idioma: 'pt' | 'es'): ProdutoPronto[] {
  if (!Array.isArray(lista)) return CATALOGO
  const es = Array.isArray(listaEs) ? listaEs : []
  const cats = new Set(CATEGORIAS.map((c) => c.id))
  const prontos: ProdutoPronto[] = []
  lista.forEach((item, i) => {
    if (!ehObjeto(item)) return
    const tr = ehObjeto(es[i]) ? es[i] : {}
    const base = ehTexto(item.ref) ? DO_CODIGO.get(item.ref) : undefined
    const nome = textoPronto(item.nome, tr.nome, base?.p.nome ?? '', idioma).trim()
    if (!nome) return
    const fotoCms = ehObjeto(item.foto) ? item.foto : {}
    const url = ehTexto(fotoCms.url) ? fotoCms.url : ''
    // Foto nova (endereço do CMS): mostra a foto no lugar do desenho 3D do produto.
    const fotoNova = /^https?:\/\//.test(url)
    const p: Produto = {
      ...(base && !fotoNova ? base.p : {}),
      nome,
      tag: textoPronto(item.tag, tr.tag, base?.p.tag ?? '', idioma),
      descricao: textoPronto(item.descricao, tr.descricao, base?.p.descricao ?? '', idioma),
      medidas: textoPronto(item.medidas, tr.medidas, base?.p.medidas ?? '', idioma) || undefined,
      img: url || base?.p.img,
      alt: (ehTexto(fotoCms.alt) && fotoCms.alt) || base?.p.alt || nome,
    }
    const cat = ehTexto(item.categoria) && cats.has(item.categoria) ? item.categoria : base?.cat ?? 'placas'
    prontos.push({ cat, p })
  })
  return prontos
}

export function montarConteudo(cms: CmsPagina | null, idioma: 'pt' | 'es'): Conteudo {
  const [secProdutos, secSobre] = CAMPOS.sections
  const produtos = secao(secProdutos, cms, idioma)
  const sobre = secao(secSobre, cms, idioma)
  return {
    produtos: produtos.saida as Record<string, string>,
    itens: produtosProntos(produtos.pt.itens, produtos.es.itens, idioma),
    sobre: sobre.saida as Conteudo['sobre'],
  }
}
