/**
 * Conteúdo do catálogo Fast — v2.
 * Mesmos dados da v1, com os campos que o UI system da LP de produtos pede:
 * `tag` (rótulo vermelho do cartão) e `orcamento` (mensagem do botão).
 */

export type Produto = {
  nome: string
  tag: string
  descricao: string
  medidas?: string
  /** Sem foto, o cartão usa o bloco neutro com marca d'água — não é placeholder. */
  img?: string
  alt?: string
  largura?: number
  altura?: number
  /** Placa em 3D: cor da face, textura opcional (foto de frente) e proporção largura/altura. */
  placa?: { cor: string; textura?: string; proporcao?: number }
  /** Perfil metálico desenhado em 3D (guia = U; montante = U com enrijecedores e furos). */
  perfil?: 'guia' | 'montante'
  /** Acessório desenhado em 3D (ver components/Modelo3D.tsx). */
  modelo?: 'cantoneira' | 'junta' | 'pingadeira-piso' | 'pingadeira-platibanda' | 'tabica' | 'rolo' | 'rolo-la' | 'rolo-pet'
  /** Complemento em 3D com a própria foto (ver components/Objeto3D.tsx). */
  objeto?: { forma: 'caixa' | 'cilindro' | 'disco' | 'pilha' | 'foto'; tex: string; prop: number; lado: string; tampa?: string; fundo?: number }
}

export type Grupo = {
  id?: string
  titulo: string
  apoio: string
  seis?: boolean
  /** Quando a tag é o nome do fabricante, e não a linha do produto. Nesses
      grupos ela sai do vermelho: a seção reúne várias marcas, e destacar uma
      delas faria o conjunto parecer de um fornecedor só. */
  tagDeMarca?: boolean
  produtos: Produto[]
}

export const NAV = [
  { href: '#produtos', label: 'Produtos' },
  { href: '#como-comprar', label: 'Como comprar' },
  { href: '#sobre', label: 'Sobre a Fast' },
  { href: '#cds', label: 'Centros de Distribuição' },
]

export const HERO = {
  eyebrow: 'Sistemas construtivos a seco',
  tituloAntes: 'Materiais e marcas com que a ',
  tituloMarca: 'Fast',
  tituloDepois: ' trabalha',
  lead: 'Placas Placo, perfis Max Steel e acabamento Vertex disponíveis nos nossos Centros de Distribuição diretos de fábrica, para conhecer, especificar e comprar com agilidade.',
}

/** Hero: cena única com as placas, os perfis e a fita, fornecida pelo cliente. */
export const HERO_CENA = {
  img: '/img/hero-cena.webp',
  alt: 'Placas de gesso Placo ST, RU e RF com montante e guia Max Steel e fitas Vertex',
  l: 1400,
  a: 777,
}

/* Atalhos logo abaixo do topo. `apoio` de Placo e de Onde retirar é
   calculado na hora (Secoes.tsx) a partir do catálogo, para nunca divergir. */
export const ATALHOS = [
  { href: '#placo', titulo: 'Placo', apoio: 'Placas de gesso', acao: 'Ver placas', img: '/img/placa-rf.webp', l: 1200, a: 750 },
  { href: '#perfis', titulo: 'Max Steel', apoio: 'Perfis de drywall e steel frame', acao: 'Ver perfis', img: '/img/montante-drywall.webp', l: 1000, a: 625 },
  { href: '#complementos', titulo: 'Complementos', apoio: 'Massas, fitas e isolamento', acao: 'Ver complementos', img: '/img/placomix-po-15.webp', l: 1200, a: 1200 },
  { href: '#cds', titulo: 'Onde retirar', apoio: 'Centros de Distribuição', acao: 'Ver centros', img: '/img/fast-simbolo.webp', l: 244, a: 240, icone: true },
]

/** Marca parceira da faixa de logos. Sem `logo`, o componente escreve o nome. */
/** Cartão da grade de marcas. `href` só nas que têm seção nesta página. */
export type Parceira = {
  nome: string
  logo?: string
  l?: number
  a?: number
  href?: string
  /** Uma linha sobre o que a marca faz, exibida no hover. Fica no que é
      verificável — a categoria de produto — em vez de adjetivo de vendas. */
  sobre: string
}



/* As marcas com que a Fast trabalha, como o cliente as listou em 23/09/2026.

   ⚠ A lista chegou como "Saint-Gobain - Placo, Quartzolit, Tekbond, Brasilit,
   Adfors, Norton, Max Steel, Ecophon". Aqui elas ficam lado a lado, sem
   subordinar umas às outras: a Max Steel é a fábrica de perfis da Fast (antiga
   Nova Metálica), não do grupo Saint-Gobain, e agrupar todas sob um dono afirmaria vínculo que não existe.
   A Saint-Gobain aparece como uma das marcas, que é o que ela é nesta grade. */
export const PARCEIRAS: Parceira[] = [
  { nome: 'Saint-Gobain', logo: '/marcas/saint-gobain.png', l: 738, a: 313,
    sobre: 'Grupo francês fundado em 1665, presente em mais de 70 países em materiais de construção.' },
  { nome: 'Placo', logo: '/marcas/placo.webp', l: 300, a: 120, href: '#placo',
    sobre: 'Placas de gesso acartonado e sistemas completos para paredes, forros e fachadas.' },
  { nome: 'Quartzolit', logo: '/marcas/quartzolit.svg', l: 300, a: 120,
    sobre: 'Argamassas, rejuntes, impermeabilizantes e produtos químicos para a construção.' },
  { nome: 'Tekbond', logo: '/marcas/tekbond.png', l: 761, a: 421,
    sobre: 'Adesivos, selantes, espumas expansivas e fitas para colagem e vedação.' },
  { nome: 'Brasilit', logo: '/marcas/brasilit.svg', l: 300, a: 120,
    sobre: 'Telhas, coberturas, caixas d\'água e placas cimentícias.' },
  { nome: 'Adfors', logo: '/marcas/adfors.svg', l: 300, a: 120,
    sobre: 'Telas e fitas em fibra de vidro para reforço e tratamento de juntas.' },
  { nome: 'Norton', logo: '/marcas/norton.svg', l: 194, a: 81,
    sobre: 'Abrasivos para corte, desbaste e acabamento: discos, lixas e rebolos.' },
  { nome: 'Max Steel', logo: '/marcas/max-steel.png', l: 896, a: 293, href: '#perfis',
    sobre: 'Perfis de aço galvanizado para drywall e steel frame.' },
  { nome: 'Ecophon', logo: '/marcas/ecophon.svg', l: 300, a: 120,
    sobre: 'Forros e painéis acústicos em lã de vidro para conforto sonoro.' },
]

/* Fotos dos produtos: packshots oficiais da Placo, baixados de
   placo.com.br/sites/mac3.placo.com.br/files/ (o HTML do site é barrado por
   Cloudflare, os arquivos de imagem não).

   ⚠ LEV e LEV 600 apontam para a mesma foto. Não é engano: a própria Placo
   serve o mesmo arquivo nas duas páginas, e a ficha de cada uma não menciona
   cor nem diferença de aspecto. */
export const PLACO_GRUPOS: Grupo[] = [
  {
    titulo: 'Placo Flex',
    apoio: 'Paredes, forros e revestimentos: o uso mais comum da obra.',
    produtos: [
      {
        nome: 'Placa ST', tag: 'Placo Flex',
        descricao: 'Placa de gesso standard para parede de drywall, forro e revestimento, com agilidade e adaptação a qualquer projeto.',
        medidas: '12,5 · 15 mm  •  1.200 x 1.800/2.400/3.000 mm  •  cor cinza',
        img: '/img/placa-st.webp', alt: 'Placa de drywall Placo ST', largura: 1200, altura: 750,
        placa: { cor: '#d8d6cd' },
      },
      {
        nome: 'Placa LEV 600', tag: 'Placo Flex',
        descricao: 'Borda rebaixada, desenvolvida para forros do tipo FHP, com acabamento uniforme e liso.',
        medidas: '12,5 mm  •  600 x 2.000 mm  •  cor cinza',
        img: '/img/placa-lev-600.webp', alt: 'Placa LEV 600', largura: 1000, altura: 625,
        placa: { cor: '#d6d8da', textura: '/img/placa-lev-tex.webp', proporcao: 0.3 },
      },
    ],
  },
  {
    titulo: 'Placo Antiumidade & Antifogo',
    apoio: 'Para áreas úmidas e para ambientes com exigência de resistência ao fogo.',
    produtos: [
      {
        nome: 'Placa RU', tag: 'Antiumidade',
        descricao: 'Placa de drywall resistente à umidade, com aditivos que reduzem a absorção de água. Para banheiros, cozinhas e áreas com umidade intermitente.',
        medidas: '12,5 · 15 mm  •  1.200 x 1.800/2.400/3.000 mm  •  cor verde',
        img: '/img/placa-ru.webp', alt: 'Placa de drywall Placo RU resistente à umidade', largura: 1200, altura: 750,
        placa: { cor: '#87ddbc' },
      },
      {
        nome: 'Placa RF', tag: 'Antifogo',
        descricao: 'Fórmula com desempenho contra incêndio, com maior resistência para os ambientes (Classificação IIA).',
        medidas: '12,5 · 15 mm  •  1.200 x 1.800/2.400/3.000 mm  •  cor rosa',
        img: '/img/placa-rf.webp', alt: 'Placa de drywall Placo RF resistente ao fogo', largura: 1200, altura: 750,
        placa: { cor: '#ecb5cc' },
      },
    ],
  },
  {
    titulo: 'Placo Performance',
    apoio: 'Mais leveza, acústica ou capacidade de fixação, conforme a exigência do projeto.',
    produtos: [
      {
        nome: 'LEV', tag: 'Performance',
        descricao: '15% mais leve que a ST, para forros de áreas internas e secas.',
        medidas: '12,5 mm  •  1.200 x 1.800/2.400 mm  •  cor cinza',
        img: '/img/placa-lev.webp', alt: 'Placa LEV', largura: 1000, altura: 625,
        placa: { cor: '#d6d8da', textura: '/img/placa-lev-tex.webp' },
      },
      {
        nome: 'Performa', tag: 'Performance',
        descricao: 'Conforto acústico e fixação de até 50 kg direto na placa.',
        medidas: '12,5 mm  •  1.200 x 1.800 mm  •  cor amarela',
        img: '/img/placa-performa.webp', alt: 'Placa Performa', largura: 1200, altura: 750,
        placa: { cor: '#e0c48f' },
      },
      {
        nome: 'Performa RU', tag: 'Performance',
        descricao: 'Alta densidade e resistência à umidade, com o mesmo desempenho acústico.',
        medidas: '12,5 mm  •  1.200 x 1.800/2.400 mm  •  cor azul-clara',
        img: '/img/placa-performa-ru.webp', alt: 'Placa Performa RU', largura: 1200, altura: 750,
        placa: { cor: '#dfe4f2', textura: '/img/placa-performa-ru-tex.webp' },
      },
    ],
  },
  {
    titulo: 'Placo Clima',
    apoio: 'Fachadas, beirais e áreas externas.',
    produtos: [
      {
        nome: 'Placa Glasroc X', tag: 'Placo Clima',
        descricao: 'Placa Glasroc X para fachadas: revestida nas duas faces com véu de vidro, resistente a umidade, mofo, raios UV, fogo e impactos.',
        medidas: '12,5 mm  •  1.200 x 2.400 mm  •  cor azul e branca',
        img: '/img/placa-glasroc-x.webp', alt: 'Placa Glasroc X para fachada', largura: 1000, altura: 625,
        placa: { cor: '#ecedea', textura: '/img/placa-glasroc-x-tex.webp' },
      },
    ],
  },
]


/* Massas, fitas e isolamento: pedido do cliente em 23/09/2026. Nomes, fotos e
   marcas vêm da própria loja da Fast (shop.fastsistemasconstrutivos.com.br),
   para o catálogo não divergir do que está à venda.

   ⚠ O cliente pediu "espuma expansiva Tekbond"; a loja só vende a Quartzolit,
   e é essa que está aqui, com a foto e a marca dela. Trocar quando houver
   foto da Tekbond. */
export const COMPLEMENTOS: Grupo[] = [
  {
    titulo: 'Massas e tratamento de juntas',
    apoio: 'Para rejuntar, nivelar e dar acabamento.',
    tagDeMarca: true,
    produtos: [
      {
        nome: 'Massa Placomix 15 kg', tag: 'Placo',
        descricao: 'Massa para drywall em pó, para tratamento de juntas e acabamento.',
        img: '/img/placomix-po-15.webp', alt: 'Massa Placomix em pó 15 kg', largura: 1200, altura: 1200,
      },
      {
        nome: 'Massa Placomix 25 kg', tag: 'Placo',
        descricao: 'Massa para drywall pronta para uso, em balde de 25 kg, para juntas e acabamento.',
        img: '/img/placomix-25.webp', alt: 'Massa Placomix 25 kg', largura: 620, altura: 620,
      },
      {
        nome: 'Basecoat Glasroc GRX 20 kg', tag: 'Placo',
        descricao: 'Basecoat para revestir a placa Glasroc X em fachadas e áreas externas.',
        img: '/img/basecoat-grx.webp', alt: 'Massa Basecoat Glasroc GRX 20 kg', largura: 1200, altura: 1200,
      },
      {
        nome: 'Fita de papel para junta 150 m', tag: 'Placo',
        descricao: 'Fita de papel microperfurado para o tratamento de juntas entre placas.',
        img: '/img/fita-papel-junta.webp', alt: 'Fita de papel para junta drywall 150 m', largura: 1200, altura: 1200,
      },
      {
        nome: 'Fita telada 90 m', tag: 'ADFORS',
        descricao: 'Fita autoadesiva em malha de fibra de vidro, para juntas e reparos.',
        img: '/img/fita-telada.webp', alt: 'Fita telada drywall 90 m', largura: 1200, altura: 1200,
      },
      {
        nome: 'Espuma expansiva', tag: 'Quartzolit',
        descricao: 'Poliuretano expansivo para preencher vãos, fixar batentes e vedar frestas.',
        img: '/img/espuma-expansiva.webp', alt: 'Espuma expansiva', largura: 1200, altura: 1200,
      },
    ],
  },
  {
    titulo: 'Isolamento térmico e acústico',
    apoio: 'Lã de vidro, lã de rocha e lã de PET para isolamento acústico e térmico de paredes e forros.',
    tagDeMarca: true,
    produtos: [
      {
        nome: 'Lã de vidro 50 mm', tag: 'Isover',
        descricao: 'Manta Wallfelt em rolo de 15 m², para isolamento acústico em paredes de drywall e forros.',
        img: '/img/la-vidro.webp', alt: 'Manta de lã de vidro 50 mm', largura: 1200, altura: 1200,
        modelo: 'rolo-la',
      },
      {
        nome: 'Lã de PET M48', tag: 'Ecofiber',
        descricao: 'Manta de poliéster reciclado, 1,20 x 25 m, para isolamento acústico.',
        img: '/img/la-pet.webp', alt: 'Manta de lã de PET M48 para isolamento acústico', largura: 1200, altura: 1200,
        modelo: 'rolo-pet',
      },
      {
        nome: 'Lã de rocha 50 mm', tag: 'LaRocha',
        descricao: 'Placa de 32 kg/m³, 4,32 m² por pacote, para isolamento térmico e acústico.',
        img: '/img/la-rocha.webp', alt: 'Placa de lã de rocha 50 mm', largura: 1200, altura: 1200,
        objeto: { forma: 'pilha', tex: '/img/la-rocha-tex.webp', prop: 1.819, lado: '#9a8158' },
      },
    ],
  },
]

/* Perfis: marca Max Steel desde 23/09/2026, a pedido do cliente. Os acessórios
   logo abaixo seguem Vertex — é linha da ADFORS e produto diferente, não o
   mesmo item com outro rótulo. */
export const PERFIS_MAXSTEEL: Grupo = {
  titulo: 'Perfis metálicos Max Steel',
  apoio: 'Perfis para drywall e perfis para steel frame, com quantidade por palete para compra em volume.',
  produtos: [
    {
      nome: 'Guia drywall', tag: 'Max Steel',
      descricao: 'Guia para drywall de 48, 70 e 90 mm, fixada no piso e no teto da parede.',
      img: '/img/guia-drywall.webp', alt: 'Guia para drywall Max Steel', largura: 1000, altura: 625,
      perfil: 'guia',
    },
    {
      nome: 'Montante drywall', tag: 'Max Steel',
      descricao: 'Montante para drywall de 48, 70 e 90 mm: o perfil vertical que recebe a placa.',
      img: '/img/montante-drywall.webp', alt: 'Montante para drywall Max Steel', largura: 1000, altura: 625,
      perfil: 'montante',
    },
  ],
}

export const VERTEX_ACESSORIOS: Grupo = {
  titulo: 'Acessórios de acabamento e revestimento',
  apoio: 'O que resolve canto, junta, drenagem e borda.',
  produtos: [
    { nome: 'Cantoneira Vertex', tag: 'Acabamento', descricao: 'Reforço e proteção de cantos, quinas, bordas de janelas e portas.', img: '/img/cantoneira-vertex.webp', alt: 'Cantoneira Vertex', largura: 1000, altura: 625, modelo: 'cantoneira' },
    { nome: 'Junta de dilatação Vertex', tag: 'Acabamento', descricao: 'Protege superfícies com junta de dilatação visível contra trincas e umidade.', img: '/img/junta-dilatacao-vertex.webp', alt: 'Junta de dilatação Vertex', largura: 1000, altura: 625, modelo: 'junta' },
    { nome: 'Pingadeira piso / parede Vertex', tag: 'Fachada', descricao: 'Proteção e drenagem da água entre a fachada e o piso.', img: '/img/pingadeira-piso-parede.webp', alt: 'Pingadeira piso/parede Vertex', largura: 1000, altura: 625, modelo: 'pingadeira-piso' },
    { nome: 'Pingadeira platibandas Vertex', tag: 'Fachada', descricao: 'Proteção de cantos e drenagem em janelas, platibandas e marquises.', img: '/img/pingadeira-platibandas.webp', alt: 'Pingadeira platibandas Vertex', largura: 1000, altura: 625, modelo: 'pingadeira-platibanda' },
    { nome: 'Fita Vertex R131', tag: 'Tratamento de juntas', descricao: 'Para tratamento de juntas, disponível em 50, 100, 200 e 250 mm x 50 m.', img: '/img/fita-vertex-r131.webp', alt: 'Fita Vertex R131', largura: 1000, altura: 625, modelo: 'rolo' },
    { nome: 'Tabica lisa branca', tag: 'Acabamento', descricao: 'Tabica para acabamento de bordas em forros de drywall e revestimentos em gesso.', img: '/img/tabica-lisa-branca.webp', alt: 'Tabica lisa branca para forro de drywall', largura: 1000, altura: 625, modelo: 'tabica' },
  ],
}

export const VERTEX_PALETE: [string, string][] = [
  ['Guia drywall 48 mm', '350'],
  ['Guia drywall 70 mm', '350'],
  ['Guia drywall 90 mm', '300'],
  ['Montante drywall 48 mm', '360'],
  ['Montante drywall 70 mm', '360'],
  ['Montante drywall 90 mm', '300'],
  ['Perfil para forros', '500'],
  ['Tabica lisa galvanizada', '2000'],
  ['Cantoneira para forros', '2000'],
]

export const VERTEX_TECNICO: { titulo: string; linhas: [string, string, string][] }[] = [
  {
    titulo: 'Normatizado',
    linhas: [
      ['Guia drywall 48 mm', 'Z275', '0,50 mm'],
      ['Guia drywall 70 mm', 'Z275', '0,50 mm'],
      ['Guia drywall 90 mm', 'Z275', '0,50 mm'],
      ['Montante drywall 48 mm', 'Z120', '0,48 mm'],
      ['Montante drywall 70 mm', 'Z120', '0,48 mm'],
      ['Montante drywall 90 mm', 'Z120', '0,48 mm'],
      ['Perfil para forros', 'Z120', '0,48 mm'],
    ],
  },
  {
    titulo: 'Premium',
    linhas: [
      ['Montante drywall 48 mm', 'Z275', '0,50 mm'],
      ['Montante drywall 70 mm', 'Z275', '0,50 mm'],
      ['Montante drywall 90 mm', 'Z275', '0,50 mm'],
      ['Perfil para forro', 'Z275', '0,50 mm'],
      ['Cantoneira para forros', 'Z275', '0,50 mm'],
    ],
  },
  {
    titulo: 'Linha Leve',
    linhas: [
      ['Guia drywall 48 mm', 'Z120', '0,43 mm'],
      ['Guia drywall 70 mm', 'Z120', '0,43 mm'],
      ['Guia drywall 90 mm', 'Z120', '0,43 mm'],
      ['Montante drywall 48 mm', 'Z120', '0,43 mm'],
      ['Montante drywall 70 mm', 'Z120', '0,43 mm'],
      ['Montante drywall 90 mm', 'Z120', '0,43 mm'],
      ['Perfil para forros', 'Z120', '0,43 mm'],
      ['Tabica lisa galvanizada', 'Z120', '0,43 mm'],
      ['Cantoneira para forros', 'Z120', '0,43 mm'],
    ],
  },
]

/** Busca no Google Maps por CD. Trocar por endereço exato quando o cliente mandar. */
export function mapa(busca: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`
}

/** Dado comercial passado pelo cliente em 23/09/2026. */
export const ALCANCE = { numero: '+820', rotulo: 'clientes atendidos no Brasil' }

/**
 * Centros de Distribuição. lat/lng = ponto do pino no mapa e base do cálculo de distância.
 * Endereços passados pelo cliente em 07/12/2026 (o CD de Japeri mudou para Olaria, RJ);
 * coordenadas conferidas no Google Maps pelo endereço com número.
 * "Como chegar" e o link do mapa usam o endereço escrito, que o Google resolve na porta.
 */
export const CDS: {
  cidade: string; uf: string; sigla: string; municipio: string
  lat: number; lng: number; endereco: string; exato: boolean; mapa: string
}[] = [
  { cidade: 'Mogi', uf: 'São Paulo', sigla: 'SP', municipio: 'Mogi das Cruzes', lat: -23.5438238, lng: -46.2652609, endereco: 'Av. Luiz Antônio de Oliveira, 190 - Jundiapeba, Mogi das Cruzes - SP, 08752-070', exato: true, mapa: '' },
  { cidade: 'Feira de Santana', uf: 'Bahia', sigla: 'BA', municipio: 'Feira de Santana', lat: -12.2470311, lng: -38.9305203, endereco: 'R. Francolino de Souza Matos Filho, 16 - Santo Antônio dos Prazeres, Feira de Santana - BA, 44071-090', exato: true, mapa: '' },
  { cidade: 'Tijucas', uf: 'Santa Catarina', sigla: 'SC', municipio: 'Tijucas', lat: -27.2520107, lng: -48.6476013, endereco: 'R. Tenente Carvalho, 123 - XV de Novembro, Tijucas - SC, 88203-102', exato: true, mapa: '' },
  { cidade: 'Olaria', uf: 'Rio de Janeiro', sigla: 'RJ', municipio: 'Rio de Janeiro', lat: -22.838981, lng: -43.2561553, endereco: 'Av. Brasil, 8685 - Olaria, Rio de Janeiro - RJ, 21012-351', exato: true, mapa: '' },
].map((cd) => ({ ...cd, mapa: mapa(cd.endereco) }))

export const LOJAS_URL = 'https://www.fastsistemasconstrutivos.com.br/lojas/'
export const SITE_URL = 'https://www.fastsistemasconstrutivos.com.br/'

/* ==========================================================================
   Hero "FAST ATACADO": produtos da vitrine giratória (12 itens — o anel é
   calculado para 12; mudando a quantidade, ajuste --n e o fator no CSS).
   ========================================================================== */

/** id do cartão do produto no catálogo — a vitrine usa para levar até ele. */
export function slugProduto(nome: string): string {
  return 'produto-' + nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** `alvo` = `nome` exato do produto no catálogo (é para lá que o clique leva). */
export const VITRINE = [
  { img: '/img/placa-st.webp', nome: 'Placa ST', alvo: 'Placa ST', cat: 'Placas' },
  { img: '/img/montante-drywall.webp', nome: 'Montante Max Steel', alvo: 'Montante drywall', cat: 'Perfis' },
  { img: '/img/placomix-po-15.webp', nome: 'Placomix 15 kg', alvo: 'Massa Placomix 15 kg', cat: 'Massas' },
  { img: '/img/placa-ru.webp', nome: 'Placa RU', alvo: 'Placa RU', cat: 'Placas' },
  { img: '/img/guia-drywall.webp', nome: 'Guia Max Steel', alvo: 'Guia drywall', cat: 'Perfis' },
  { img: '/img/fita-telada.webp', nome: 'Fita telada', alvo: 'Fita telada 90 m', cat: 'Fitas' },
  { img: '/img/placa-rf.webp', nome: 'Placa RF', alvo: 'Placa RF', cat: 'Placas' },
  { img: '/img/cantoneira-vertex.webp', nome: 'Cantoneira Vertex', alvo: 'Cantoneira Vertex', cat: 'Acabamento' },
  { img: '/img/placomix-25.webp', nome: 'Placomix 25 kg', alvo: 'Massa Placomix 25 kg', cat: 'Massas' },
  { img: '/img/placa-glasroc-x.webp', nome: 'Glasroc X', alvo: 'Placa Glasroc X', cat: 'Placas' },
  { img: '/img/la-vidro.webp', nome: 'Lã de vidro', alvo: 'Lã de vidro 50 mm', cat: 'Isolamento' },
  { img: '/img/placa-performa.webp', nome: 'Placa Performa', alvo: 'Performa', cat: 'Placas' },
]

/* ==========================================================================
   Sobre a Fast (confiança) e Como comprar (processo).
   ⚠ Só dados que a Fast já publica ou passou: pioneira na construção a seco,
   maior rede de franquias do setor certificada pela ABF, +820 clientes, 4 CDs
   e as marcas parceiras. Prazos de cotação/entrega e condições de pagamento
   NÃO foram informados — confirmar com o comercial antes de colocar números.
   ========================================================================== */
export const SOBRE_DIFERENCIAIS = [
  { titulo: 'Pioneira na construção a seco', texto: 'A Fast abriu caminho para drywall e steel frame no Brasil e conhece o sistema da placa ao acabamento.', icone: 'pioneira' },
  { titulo: 'Marcas líderes do mercado', texto: 'Placo, Max Steel, Adfors, Quartzolit e outras marcas parceiras, com procedência garantida.', icone: 'marcas' },
  { titulo: 'Estoque perto da sua obra', texto: 'Quatro Centros de Distribuição no Sudeste, Sul e Nordeste para abastecer obras em todo o país.', icone: 'estoque' },
  { titulo: 'Orientação técnica', texto: 'Time que entende de obra seca e ajuda a especificar o material certo para cada projeto.', icone: 'tecnica' },
] as const

export const PROCESSO = [
  { titulo: 'Envie sua lista ou projeto', texto: 'Preencha o formulário com a lista de materiais e as quantidades da obra.', icone: 'lista' },
  { titulo: 'Receba a cotação', texto: 'O time do atacado monta a proposta com condições comerciais para o seu volume.', icone: 'cotacao' },
  { titulo: 'Feche o pedido', texto: 'Você aprova os itens, a forma de pagamento e o cronograma de fornecimento.', icone: 'pedido' },
  { titulo: 'Retire ou receba', texto: 'O material sai do Centro de Distribuição mais próximo, com a logística combinada com você.', icone: 'entrega' },
] as const
