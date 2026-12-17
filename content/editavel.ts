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
  CDS,
  COMPLEMENTOS,
  PROCESSO,
  mapa,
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

/* ---------- como comprar, CDs, contato e rodapé ---------- */

const UFS = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO']

/** textos em português (chaves do dicionário); a resposta com os CDs usa o marcador {cds} */
export const PERGUNTAS: { p: string; r: string }[] = [
  {
    p: 'O que é drywall?',
    r: 'Drywall é o sistema de construção a seco em que placas de gesso acartonado são parafusadas numa estrutura de perfis de aço galvanizado (guias e montantes). Serve para parede, forro e revestimento, com obra mais limpa e rápida que a alvenaria.',
  },
  {
    p: 'Qual a diferença entre guia e montante de drywall?',
    r: 'A guia é o perfil fixado no piso e no teto. O montante é o perfil vertical encaixado nas guias, onde as placas são parafusadas. Os dois existem em 48, 70 e 90 mm, e essa medida define a espessura da parede.',
  },
  {
    p: 'Qual placa de drywall usar em cada ambiente?',
    r: 'Placa ST para áreas secas; placa RU, resistente à umidade, para banheiros, cozinhas e áreas com umidade intermitente; placa RF para exigência de resistência ao fogo; e Glasroc X para fachadas e áreas externas.',
  },
  {
    p: 'Lã de vidro ou lã de rocha: qual escolher?',
    r: 'As duas fazem isolamento acústico e térmico no miolo da parede de drywall e do forro. A lã de rocha é mais densa e suporta temperaturas mais altas; a lã de vidro é mais leve e fácil de manusear. A lã de PET é a opção em poliéster reciclado. O time Fast indica a melhor para o seu projeto.',
  },
  {
    p: 'Qual a diferença entre perfil de drywall e perfil de steel frame?',
    r: 'Os perfis para drywall formam paredes e forros internos, sem função estrutural. Os perfis para steel frame (light steel frame) têm aço mais espesso e formam a estrutura da edificação.',
  },
  {
    p: 'Como funciona o preço da placa de drywall no atacado?',
    r: 'O preço depende do volume, da linha da placa e do Centro de Distribuição de onde o material sai. Envie a lista da obra pelo formulário e o time de atacado retorna com a cotação.',
  },
  {
    p: 'Onde comprar drywall no atacado?',
    r: 'Direto com a Fast, pelo formulário de cotação desta página. Envie a lista de materiais e o time de atacado entra em contato: a cotação sai do Centro de Distribuição mais próximo ({cds}).',
  },
]

export const REDES_PADRAO = {
  facebook: 'https://www.facebook.com/fastdrywalloficial',
  instagram: 'https://www.instagram.com/fastsistemasconstrutivo/',
  youtube: 'https://www.youtube.com/@fastsistemasconstrutivos',
  linkedin: 'https://www.linkedin.com/company/fast-drywall-steel-frame/',
}

const link = (key: string, label: string, valor: string, help = 'Endereço completo, começando com https://. Vazio esconde o link.'): Campo =>
  ({ key, label, type: 'text', default: valor, max: 300, help })

/* ---------- banner do topo ---------- */
export const BANNER_PADRAO = {
  arte: '/img/banner-atacado.webp',
  arte_celular: '/img/banner-atacado-mobile.webp',
  titulo: 'Fast Atacado: atacado de construção a seco',
  alt: 'Fast Sistemas Construtivos: atacado de construção a seco. Drywall, steel frame e acústica para compras em volume. Marcas Ruffino, Ecoframe, Placo, Brasilit, Adfors, Ecophon, Quartzolit e Isover.',
}

/* ---------- lista de campos que o CMS mostra ---------- */

export const CAMPOS: { version: 1; sections: Secao[] } = {
  version: 1,
  sections: [
    {
      key: 'banner', label: 'Banner principal',
      help: 'Arte do topo da página, em português. A arte inteira leva ao pedido de cotação. A versão em espanhol continua com a arte do código.',
      fields: [
        foto('arte', 'Arte do computador (2000 × 668)', BANNER_PADRAO.arte, BANNER_PADRAO.alt),
        foto('arte_celular', 'Arte do celular (900 × 1600)', BANNER_PADRAO.arte_celular, BANNER_PADRAO.alt),
        texto('titulo', 'Título para o Google (não aparece na arte)', BANNER_PADRAO.titulo, { max: 120 }),
      ],
    },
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
    {
      key: 'comprar', label: 'Como comprar',
      help: 'Os quatro passos da compra no atacado. Cada passo mantém a ilustração dele.',
      fields: [
        texto('eyebrow', 'Chamada acima do título', 'Como comprar no atacado', { max: 60 }),
        texto('titulo', 'Título', 'Do orçamento à obra em quatro passos', { max: 120 }),
        paragrafo('lead', 'Texto de apoio', 'Um time dedicado ao atacado acompanha o seu pedido do primeiro contato até o material sair do CD.', { max: 400 }),
        ...PROCESSO.flatMap((p, i) => [
          texto(`passo${i + 1}_titulo`, `Passo ${i + 1}: título`, p.titulo, { max: 80 }),
          paragrafo(`passo${i + 1}_texto`, `Passo ${i + 1}: texto`, p.texto, { max: 300 }),
        ]),
        texto('fim_texto', 'Chamada final: texto', 'Comece agora: envie sua lista e receba a cotação do atacado.', { max: 160 }),
        texto('fim_botao', 'Chamada final: botão', 'Enviar minha lista', { max: 40 }),
      ],
    },
    {
      key: 'cds', label: 'Centros de Distribuição',
      help: 'Mapa, contagem e lista de cidades em toda a página saem desta lista.',
      fields: [
        texto('eyebrow', 'Chamada acima do título', 'Logística nacional', { max: 60 }),
        texto('titulo', 'Título', 'Encontre o Centro de Distribuição mais perto da sua obra', { max: 120 }),
        paragrafo('lead', 'Texto de apoio', 'Distribuidora de drywall e steel frame com {n} Centros de Distribuição no Sudeste, Sul e Nordeste. Digite o CEP e veja onde comprar drywall mais perto da sua obra.',
          { max: 400, help: '{n} vira o número de Centros de Distribuição da lista.' }),
        {
          key: 'lista', label: 'Centros de Distribuição', type: 'list', item_label: 'Centro de Distribuição', item_title: 'cidade', max_items: 30,
          help: 'Latitude e longitude marcam o pino no mapa e calculam a distância até a obra (no Google Maps: clique com o botão direito no local).',
          fields: [
            { key: 'cidade', label: 'Nome curto (ex.: Mogi)', type: 'text', max: 40 },
            { key: 'municipio', label: 'Município', type: 'text', max: 60 },
            { key: 'uf', label: 'Estado por extenso', type: 'text', max: 40 },
            { key: 'sigla', label: 'UF', type: 'select', options: UFS.map((u) => ({ value: u, label: u })) },
            { key: 'endereco', label: 'Endereço completo', type: 'text', max: 200, help: 'Usado no botão "Como chegar".' },
            { key: 'lat', label: 'Latitude', type: 'text', max: 20, help: 'Ex.: -23.5438238' },
            { key: 'lng', label: 'Longitude', type: 'text', max: 20, help: 'Ex.: -46.2652609' },
          ],
          default: CDS.map((c) => ({ cidade: c.cidade, municipio: c.municipio, uf: c.uf, sigla: c.sigla, endereco: c.endereco, lat: String(c.lat), lng: String(c.lng) })),
        },
      ],
    },
    {
      key: 'contato', label: 'Fale com a Fast e perguntas frequentes',
      fields: [
        texto('eyebrow', 'Chamada acima do título', 'Fale com a Fast', { max: 60 }),
        texto('titulo', 'Título', 'Fornecedor de drywall e steel frame para a sua empresa', { max: 120 }),
        paragrafo('lead', 'Texto de apoio', 'Orientação técnica para especificar e condições de atacado para comprar placas, perfis, massas e isolamento.', { max: 400 }),
        texto('canal1_rotulo', 'Cotação: rótulo', 'Cotação no atacado', { max: 40 }),
        texto('canal1_acao', 'Cotação: chamada', 'Enviar minha lista', { max: 60 }),
        texto('canal2_rotulo', 'Centros de Distribuição: rótulo', 'Centros de Distribuição', { max: 40, help: 'Aparece depois do número de CDs.' }),
        texto('canal2_acao', 'Centros de Distribuição: chamada', 'Achar o mais perto da obra', { max: 60 }),
        texto('canal3_rotulo', 'Lojas: rótulo', 'Rede de lojas Fast', { max: 40 }),
        texto('canal3_acao', 'Lojas: chamada', 'Encontrar uma loja', { max: 60 }),
        {
          key: 'perguntas', label: 'Perguntas frequentes', type: 'list', item_label: 'Pergunta', item_title: 'p', max_items: 30,
          help: 'Também vão para o Google como dados estruturados. Na resposta, {cds} vira a lista de cidades dos CDs.',
          fields: [
            { key: 'p', label: 'Pergunta', type: 'text', translate: true, max: 200 },
            { key: 'r', label: 'Resposta', type: 'textarea', translate: true, max: 1200 },
          ],
          default: PERGUNTAS.map((x) => ({ ...x })),
        },
      ],
    },
    {
      key: 'rodape', label: 'Rodapé',
      fields: [
        texto('slogan', 'Frase abaixo do logo', 'Inovação construtiva, confiança garantida.', { max: 120 }),
        { key: 'email', label: 'E-mail de atendimento', type: 'text', default: 'atendimento@fastsistemasconstrutivos.com.br', max: 120 },
        link('loja_online', 'Loja online', 'https://shop.fastsistemasconstrutivos.com.br'),
        link('facebook', 'Facebook', REDES_PADRAO.facebook),
        link('instagram', 'Instagram', REDES_PADRAO.instagram),
        link('youtube', 'YouTube', REDES_PADRAO.youtube),
        link('linkedin', 'LinkedIn', REDES_PADRAO.linkedin),
        texto('copyright', 'Linha final', '© 2026 Fast Sistemas Construtivos. Todos os direitos reservados.', { max: 160 }),
      ],
    },
  ],
}

/* ---------- junção do CMS com o código ---------- */

export type CmsPagina = { pt: Record<string, Record<string, unknown>>; es: Record<string, Record<string, unknown>> }
export type FotoPronta = { url: string; alt: string }
export type ProdutoPronto = { cat: string; p: Produto }
export type CdPronto = { cidade: string; uf: string; sigla: string; municipio: string; lat: number; lng: number; endereco: string; exato: boolean; mapa: string }
export type Conteudo = {
  comprar: Record<string, string>
  cdsTextos: Record<string, string>
  /** Centros de Distribuição, na ordem do CMS */
  cds: CdPronto[]
  contato: Record<string, string>
  perguntas: { p: string; r: string }[]
  rodape: Record<string, string>
  produtos: Record<string, string>
  /** produtos do catálogo, na ordem do site */
  itens: ProdutoPronto[]
  sobre: Record<string, string> & Record<`${string}_foto`, FotoPronta>
  banner: { arte: FotoPronta; arte_celular: FotoPronta; titulo: string }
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

/** Lista genérica: a do CMS, quando existe, com o espanhol de cada item; senão, a do código. */
function listaPronta(campo: Campo, lista: unknown, listaEs: unknown, idioma: 'pt' | 'es'): Record<string, string>[] {
  if (campo.type !== 'list') return []
  const itens = Array.isArray(lista) ? lista : campo.default
  const es = Array.isArray(lista) && Array.isArray(listaEs) ? listaEs : []
  return itens.filter(ehObjeto).map((item, i) => {
    const tr = ehObjeto(es[i]) ? es[i] : {}
    return Object.fromEntries(campo.fields.map((f) => [f.key, textoPronto(item[f.key], tr[f.key], '', idioma)]))
  })
}

const numero = (v: string) => Number(v.trim().replace(',', '.'))
const linkSeguro = (v: string) => (/^https:\/\/[^\s]+$/.test(v) ? v : '')

export function montarConteudo(cms: CmsPagina | null, idioma: 'pt' | 'es'): Conteudo {
  const sec = (key: string) => CAMPOS.sections.find((s) => s.key === key)!
  const lista = (s: ReturnType<typeof secao>, campo: string, key: string) =>
    listaPronta(sec(key).fields.find((f) => f.key === campo)!, s.pt[campo], s.es[campo], idioma)
  const produtos = secao(sec('produtos'), cms, idioma)
  const sobre = secao(sec('sobre'), cms, idioma)
  const comprar = secao(sec('comprar'), cms, idioma)
  const cds = secao(sec('cds'), cms, idioma)
  const contato = secao(sec('contato'), cms, idioma)
  const rodape = secao(sec('rodape'), cms, idioma)
  const banner = secao(sec('banner'), cms, idioma)

  // CD sem nome ou com coordenada inválida fica de fora (o mapa não teria onde pôr o pino)
  let listaCds: CdPronto[] = lista(cds, 'lista', 'cds')
    .map((c) => ({ ...c, lat: numero(c.lat), lng: numero(c.lng), exato: true, mapa: mapa(c.endereco || `${c.municipio}, ${c.sigla}`) }) as CdPronto)
    .filter((c) => c.cidade.trim() && Math.abs(c.lat) <= 90 && Math.abs(c.lng) <= 180 && !Number.isNaN(c.lat + c.lng))
  if (!listaCds.length) listaCds = CDS

  const textosRodape = rodape.saida as Record<string, string>
  for (const k of ['loja_online', 'facebook', 'instagram', 'youtube', 'linkedin']) textosRodape[k] = linkSeguro(textosRodape[k])
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(textosRodape.email)) textosRodape.email = 'atendimento@fastsistemasconstrutivos.com.br'

  return {
    comprar: comprar.saida as Record<string, string>,
    cdsTextos: cds.saida as Record<string, string>,
    cds: listaCds,
    contato: contato.saida as Record<string, string>,
    perguntas: lista(contato, 'perguntas', 'contato').filter((x) => x.p.trim() && x.r.trim()).map((x) => ({ p: x.p, r: x.r })),
    rodape: textosRodape,
    produtos: produtos.saida as Record<string, string>,
    itens: produtosProntos(produtos.pt.itens, produtos.es.itens, idioma),
    sobre: sobre.saida as Conteudo['sobre'],
    banner: banner.saida as Conteudo['banner'],
  }
}
