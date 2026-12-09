// Hero (HeroAtacado), formulário de orçamento (Orcamento) e blocos de ui.tsx.
const es: Record<string, string> = {
  // Hero
  'Marcas': 'Marcas',
  'parceiras': 'asociadas',
  'Fast Atacado': 'Fast Mayorista',
  'ATACADO': 'MAYORISTA',
  'Placas de drywall Placo, perfis Max Steel para drywall e steel frame e acabamento em volume, direto dos nossos Centros de Distribuição.':
    'Placas de drywall Placo, perfiles Max Steel para drywall y steel frame y terminaciones en volumen, directo de nuestros Centros de Distribución.',
  'Ver produtos': 'Ver productos',
  'Ver {produto} no catálogo': 'Ver {produto} en el catálogo',
  // vitrine (VITRINE em content/catalogo.ts)
  'Placa ST': 'Placa ST',
  'Montante Max Steel': 'Montante Max Steel',
  'Placomix 15 kg': 'Placomix 15 kg',
  'Placa RU': 'Placa RU',
  'Guia Max Steel': 'Solera Max Steel',
  'Fita telada': 'Cinta de malla',
  'Placa RF': 'Placa RF',
  'Cantoneira Vertex': 'Esquinero Vertex',
  'Placomix 25 kg': 'Placomix 25 kg',
  'Glasroc X': 'Glasroc X',
  'Lã de vidro': 'Lana de vidrio',
  'Placa Performa': 'Placa Performa',

  // Orçamento (botão flutuante + formulário)
  'Fechar': 'Cerrar',
  // formulário de cotação (components/Orcamento.tsx)
  'Pedir cotação': 'Pedir cotización',
  'Somente compras em grande volume': 'Solo compras en gran volumen',
  'Envie a sua lista de materiais. O nosso time de atacado analisa o pedido e entra em contato com você pelo telefone informado.':
    'Envía tu lista de materiales. Nuestro equipo de venta mayorista analiza el pedido y se pone en contacto contigo por el teléfono indicado.',
  '(11) 99999-9999': '(11) 99999-9999',
  // carrinho do pedido de revenda (components/Orcamento.tsx, lib/pedido.ts)
  'Exclusivo para revendedores': 'Exclusivo para revendedores',
  'Monte o seu pedido de revenda': 'Arma tu pedido de reventa',
  'Escolha os produtos e as quantidades em pallet fechado ou caixa fechada. O nosso time de atacado monta a cotação para revenda e retorna pelo telefone informado.':
    'Elige los productos y las cantidades en pallet cerrado o caja cerrada. Nuestro equipo de venta mayorista prepara la cotización para reventa y te contacta por el teléfono indicado.',
  'O nosso time de atacado vai analisar o seu pedido e entrar em contato pelo telefone informado. Não é preciso enviar de novo: é só aguardar o nosso retorno.':
    'Nuestro equipo de venta mayorista analizará tu pedido y se pondrá en contacto por el teléfono indicado. No hace falta enviarlo de nuevo: solo espera nuestra respuesta.',
  'Produtos do pedido': 'Productos del pedido',
  'Pallet fechado': 'Pallet cerrado',
  'Caixa fechada': 'Caja cerrada',
  'Quantidade': 'Cantidad',
  'Quantidade de {p}': 'Cantidad de {p}',
  'Unidade de {p}': 'Unidad de {p}',
  'Diminuir': 'Disminuir',
  'Aumentar': 'Aumentar',
  'Remover {p}': 'Quitar {p}',
  'Nenhum produto ainda. Escolha abaixo ou use “Adicionar ao pedido” nos cartões do catálogo.':
    'Todavía no hay productos. Elige abajo o usa “Agregar al pedido” en las tarjetas del catálogo.',
  'Escolha um produto': 'Elige un producto',
  '+ Escolha um produto': '+ Elige un producto',
  '+ Adicionar outro produto': '+ Agregar otro producto',
  'Placas Placo': 'Placas Placo',
  'Perfis Max Steel': 'Perfiles Max Steel',
  'Observações': 'Observaciones',
  '(opcional)': '(opcional)',
  'Ex.: espessura das placas, medida dos perfis, outros produtos ou CD de retirada.':
    'Ej.: espesor de las placas, medida de los perfiles, otros productos o CD de retiro.',
  'Adicione pelo menos um produto ao pedido.': 'Agrega al menos un producto al pedido.',
  'Adicionar ao pedido': 'Agregar al pedido',
  'Adicionar {produto} ao pedido': 'Agregar {produto} al pedido',
  'Adicionar {p} ao pedido': 'Agregar {p} al pedido',
  'Meu pedido': 'Mi pedido',
  'Meu pedido: {n} produtos': 'Mi pedido: {n} productos',
  'Montar pedido': 'Armar pedido',
  'Montar pedido de revenda': 'Armar pedido de reventa',
  'Materiais e quantidades': 'Materiales y cantidades',
  'Ex.: 300 placas ST 12,5 mm, 200 montantes 70 mm, 100 guias 70 mm. Pode colar a lista da obra.':
    'Ej.: 300 placas ST 12,5 mm, 200 montantes 70 mm, 100 soleras 70 mm. Puedes pegar la lista de la obra.',
  'Quanto mais completa a lista, mais rápida e precisa a cotação.': 'Cuanto más completa la lista, más rápida y precisa la cotización.',
  'Conte quais materiais e quantidades você precisa.': 'Cuéntanos qué materiales y cantidades necesitas.',
  'Enviando…': 'Enviando…',
  'Enviar pedido de cotação': 'Enviar pedido de cotización',
  'Não conseguimos enviar o seu pedido agora. Tente de novo em instantes.': 'No pudimos enviar tu pedido ahora. Inténtalo de nuevo en unos instantes.',
  'Não é preciso nos chamar: o retorno é feito pelo nosso time de atacado.': 'No hace falta escribirnos: nuestro equipo de venta mayorista te contactará.',
  'Pedido recebido!': '¡Pedido recibido!',
  'O nosso time de atacado vai analisar a sua lista e entrar em contato pelo telefone informado. Não é preciso enviar de novo: é só aguardar o nosso retorno.':
    'Nuestro equipo de venta mayorista analizará tu lista y se pondrá en contacto por el teléfono indicado. No hace falta enviarlo de nuevo: solo espera nuestra respuesta.',
  'Nome': 'Nombre',
  'Como podemos te chamar?': '¿Cómo te llamamos?',
  'Telefone com DDD': 'Teléfono con código de área',
  'Preencha o seu nome.': 'Completa tu nombre.',
  'Preencha o seu telefone.': 'Completa tu teléfono.',
  'Telefone incompleto: escreva com o DDD.': 'Teléfono incompleto: escríbelo con el código de área.',
  'Meu nome é {nome}.': 'Mi nombre es {nome}.',
  'Abrir a conversa': 'Abrir la conversación',

  // ui.tsx (CardProduto)
  'Quero um orçamento de {produto}.': 'Quiero un presupuesto de {produto}.',
  'Pedir orçamento de {produto}': 'Pedir presupuesto de {produto}',
  'Trabalhamos com diversos produtos': 'Trabajamos con diversos productos',
  'no atacado': 'al por mayor',
  'Ver no catálogo': 'Ver en el catálogo',
  'atacado de construção a seco': 'venta mayorista de construcción en seco',
  'Fast Sistemas Construtivos: atacado de construção a seco. Drywall, steel frame e acústica para compras em volume. Marcas Ruffino, Ecoframe, Placo, Brasilit, Adfors, Ecophon, Quartzolit e Isover.': 'Fast Sistemas Construtivos: venta mayorista de construcción en seco. Drywall, steel frame y acústica para compras en volumen. Marcas Ruffino, Ecoframe, Placo, Brasilit, Adfors, Ecophon, Quartzolit e Isover.',
  'Linha completa': 'Línea completa',
  'Compra em volume': 'Compra en volumen',
  '4 Centros de Distribuição': '4 Centros de Distribución',
  'Placas': 'Placas',
  'Perfis': 'Perfiles',
  'Massas': 'Masillas',
  'Fitas': 'Cintas',
}

export default es
