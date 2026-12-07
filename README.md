Catálogo Fast — Materiais e Marcas

Landing page desenvolvida em Next.js 15 para apresentar o catálogo de materiais comercializados no atacado pela Fast Sistemas Construtivos.

O conteúdo foi extraído do catálogo original de materiais da Fast, disponibilizado inicialmente como um artefato React empacotado. A partir desse material, a aplicação foi reorganizada e reconstruída para funcionar como uma landing page independente, responsiva, otimizada e de fácil manutenção.

1. Estrutura do projeto

A aplicação está localizada na raiz do repositório, e não dentro de uma subpasta.

Essa organização é intencional: permite que a Vercel identifique automaticamente o projeto Next.js e execute o processo de build sem a necessidade de configurar manualmente o campo Root Directory.

A estrutura principal está organizada da seguinte maneira:

text
hml-fast-atacado/
│
├── app/
│   ├── api/lead/route.ts
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── Header.tsx
│   ├── Orcamento.tsx
│   └── ...
│
├── content/
│   ├── catalogo.ts
│   └── orcamento.ts
│
├── public/
│   ├── img/
│   ├── marcas/
│   │   └── placo.webp
│   ├── logo-fast.svg
│   ├── logo-fast-branco.png
│   └── icon-fast.svg
│
├── next.config.mjs
├── package.json
└── ...

Responsabilidade de cada arquivo
Arquivo	Responsabilidade
app/page.tsx	Composição principal da landing page e organização das seções.
app/layout.tsx	Layout global, metadados, fontes e configuração do domínio principal.
app/globals.css	Fonte única dos estilos visuais, tokens, componentes e regras responsivas.
components/Header.tsx	Cabeçalho, navegação e gaveta lateral do menu mobile.
components/Orcamento.tsx	Botão flutuante "Pedir cotação" e formulário de pedido de cotação do atacado.
app/api/lead/route.ts	Recebe o formulário, valida e repassa o lead ao webhook do n8n (card no CRM).
content/catalogo.ts	Fonte de dados do catálogo: produtos, especificações, marcas, imagens e centros de distribuição.
content/orcamento.ts	Link dos botões de cotação (#orcamento) e lista de motivos da compra.
public/img/	Fotografias dos produtos e imagens utilizadas na composição visual da página.
public/marcas/	Logotipos das marcas presentes no catálogo.
public/logo-fast.svg	Logotipo original utilizado na navegação.
public/logo-fast-branco.png	Versão adaptada do logotipo para utilização sobre fundos escuros.
public/icon-fast.svg	Símbolo em formato de losango utilizado como marca-d'água.

Importante: todo o conteúdo comercial do catálogo deve ser atualizado em content/catalogo.ts. Evite alterar informações diretamente no JSX de app/page.tsx ou nos componentes. Essa separação facilita atualizações futuras sem interferir na estrutura visual da aplicação.

2. Instalação e execução

O projeto utiliza Next.js 15 e pode ser executado localmente com os comandos abaixo.

Instalar dependências
bash
npm install

Executar em ambiente de desenvolvimento
bash
npm run dev


Após iniciar o servidor, acesse:

http://localhost:3000

Gerar build de produção
bash
npm run build


O projeto está preparado para gerar uma página estática por meio do processo de prerenderização do Next.js.

Caso a publicação seja feita como site estático, sem utilização de um servidor Next.js em produção, basta configurar o arquivo next.config.mjs com:

js
const nextConfig = {
  output: 'export',
};

export default nextConfig;


Com essa configuração, o Next.js gera a pasta out/, que contém os arquivos estáticos prontos para publicação em uma hospedagem compatível.

3. Identidade visual e design system

O visual da landing page foi desenvolvido seguindo o design system utilizado na LP de produtos da Fast, disponível no projeto volucerdevs/lp-produtos-fast.

A referência visual é o site institucional:

https://www.fastsistemasconstrutivos.com.br

O objetivo foi manter a identidade visual da empresa e garantir consistência entre as páginas comerciais da Fast.

Diretrizes visuais aplicadas
Tipografia: Urbanist para títulos e elementos de destaque; DM Sans para textos e informações complementares. Ambas são carregadas por meio do next/font.
Cor institucional: vermelho #d01218, utilizado pontualmente em elementos de identificação, como eyebrows, tags e palavras de destaque nos títulos.
Botões: formato de pílula, predominantemente na cor preta, evitando o uso excessivo do vermelho.
Fundos: alternância entre branco e cinza-claro #f5f5f5 para organizar visualmente as seções.
Bordas: cantos arredondados de 22px e 30px, conforme o tipo de componente.
Animações: transições suaves utilizando cubic-bezier(.2,0,0,1).
Organização dos estilos

O arquivo app/globals.css concentra a identidade visual da aplicação.

Ele reúne:

Variáveis e tokens visuais.
Tipografia e hierarquia de textos.
Estilos dos componentes.
Espaçamentos e dimensões.
Responsividade.
Estados de interação e animações.

Os estilos que anteriormente ficavam distribuídos em propriedades inline foram transferidos para classes CSS.

Essa decisão centraliza a manutenção visual e evita que diferentes componentes desenvolvam padrões de estilização inconsistentes.

SEO e domínio

O domínio principal da aplicação está centralizado na constante SITE, localizada em app/layout.tsx.

Essa constante é utilizada para alimentar as configurações de URL canônica (canonical) e Open Graph.

Assim, caso o domínio definitivo da landing page seja alterado, a atualização pode ser feita em um único ponto, sem precisar procurar URLs espalhadas pelo projeto.

4. Conteúdo e organização do catálogo

A landing page apresenta os materiais comercializados pela Fast, preservando a organização e as informações essenciais do catálogo original.

Todos os 20 produtos possuem fotografias, permitindo que o visitante identifique visualmente cada material antes de consultar suas especificações.

O conteúdo foi separado da estrutura de apresentação para facilitar futuras alterações comerciais.

Produtos e imagens

As imagens dos produtos possuem duas origens principais:

Placas: packshots oficiais disponibilizados pela Placo.
Perfis e acessórios: imagens extraídas do bundle original do catálogo React.

As imagens dos perfis e acessórios passaram por ajustes de tratamento e enquadramento para preencher corretamente os blocos dos cartões, evitando que os produtos ficassem pequenos ou visualmente deslocados no centro de grandes áreas brancas.

Particularidade: LEV e LEV 600

Os produtos LEV e LEV 600 utilizam a mesma fotografia.

Isso foi mantido intencionalmente porque a Placo disponibiliza o mesmo arquivo de imagem nas duas páginas de produto.

Além disso, as fichas técnicas consultadas não apresentam indicação de diferença de cor ou aspecto visual que justifique utilizar imagens distintas.

Portanto, a repetição da fotografia não é um erro de montagem.

5. Marcas presentes no catálogo

A seção de marcas mantém as duas fornecedoras presentes no catálogo original:

Placo
Vertex

Durante o desenvolvimento, chegaram a ser adicionadas outras oito marcas fornecedoras da Fast:

Saint-Gobain
Isover
Ecophon
Quartzolit
Brasilit
Adfors
Tekbond
Ruffino

Entretanto, após uma solicitação do cliente, essas marcas foram removidas da versão atual.

As informações e descrições utilizadas naquela versão anterior permanecem registradas no histórico da nota do cofre e podem ser recuperadas caso exista uma nova solicitação de inclusão.

Logo da Placo

O cartão da Placo utiliza o arquivo:

public/marcas/placo.webp

O logotipo substituiu o nome textual da marca, proporcionando uma apresentação mais alinhada à identidade visual oficial.

Identificação da Vertex

A Vertex permanece representada pelo wordmark textual Vertex®.

Essa escolha foi feita intencionalmente, e não por ausência acidental de um arquivo de imagem.

A Vertex é uma linha de produtos da ADFORS, empresa do grupo Saint-Gobain, e não possui uma identidade de marca independente equivalente à da Placo.

A informação foi conferida no catálogo oficial da ADFORS e na ficha técnica publicada pela AECweb, que identifica a Vertex como uma linha desenvolvida pela Adfors.

Por esse motivo, não foi utilizada a logo da ADFORS no cartão da Vertex.

Utilizar a identidade visual da fabricante poderia transmitir a impressão de que o cartão representa a marca ADFORS, quando, na realidade, o objetivo é identificar a linha de produtos Vertex.

O componente também está preparado para apresentar o nome da marca como wordmark quando não existe um arquivo de logotipo correspondente.

6. Logotipo da Fast

A logo original da Fast possui o texto principal em cinza (rgb(32,32,32)).

Como essa tonalidade apresentava pouca legibilidade sobre o fundo escuro da navegação, foi criada uma versão adaptada para essa aplicação.

Arquivo:

public/logo-fast-branco.png

O tratamento consistiu em recolorir somente os pixels cinzas para branco, preservando:

O símbolo em formato de losango.
A identidade original do logotipo.
O texto secundário "Drywall & Steel Frame" em vermelho.

O arquivo original foi mantido no repositório, sem substituição ou perda do material de origem.

7. Navegação e menu responsivo

A navegação foi reformulada para melhorar a experiência em dispositivos móveis.

Na versão original, os links do menu permaneciam organizados em uma fileira com rolagem horizontal.

Na implementação atual, o comportamento muda conforme a largura da tela.

Desktop

A navegação mantém os links visíveis no cabeçalho, permitindo acesso direto às seções da página.

Mobile

Abaixo de 860px, os links são substituídos por um botão chamado Menu.

Ao acioná-lo, é aberta uma gaveta lateral contendo:

Links de navegação.
Fundo escurecido (overlay) para destacar o menu.
CTA para solicitação de orçamento.

O menu foi implementado em components/Header.tsx, que utiliza a diretiva 'use client' para permitir o gerenciamento dos estados de abertura e fechamento.

8. Centros de Distribuição e Google Maps

Os cartões dos Centros de Distribuição passaram a ser clicáveis.

Ao selecionar um cartão, o visitante é direcionado para uma pesquisa no Google Maps correspondente ao nome do centro e à cidade.

Essa implementação substituiu os cartões meramente informativos por elementos que permitem ao visitante consultar a localização e obter orientações de acesso.

Atenção: os links atuais são pesquisas textuais no Google Maps, e não endereços geográficos confirmados.

Portanto, a localização apresentada depende dos resultados encontrados pelo Google.

A substituição por links diretos e endereços exatos está registrada na seção de pendências.

Os dados de localização estão organizados em content/catalogo.ts, no campo mapa de cada centro.

9. Formulário de cotação do atacado (sem WhatsApp)

O atacado não tem um número fixo de WhatsApp: o pedido vira um card no CRM e o time de atacado é quem entra em contato com o cliente. Por isso a página não abre conversa no WhatsApp em nenhum ponto.

Funcionamento do fluxo
Todo botão de cotação (hero, banner, header, menu, cartões de produto, CDs, FAQ, rodapé e o botão flutuante) aponta para #orcamento.
O componente Orcamento abre o formulário. Nos cartões de produto, o nome do produto já entra na lista de materiais.
O formulário deixa claro que é só para compras em grande volume e que o retorno é feito pelo time de atacado.
Campos obrigatórios: nome, telefone com DDD, motivo da compra (obra própria, obra de cliente, revenda, outro) e materiais e quantidades.
O envio vai para /api/lead (app/api/lead/route.ts), que valida os campos e repassa ao n8n.
Depois do envio, o visitante vê a confirmação de que o time vai entrar em contato.

Webhook do n8n

URL padrão: https://n8n.unitycompany.com.br/webhook/fastsistemas-produtosematacado
Pode ser trocada sem mexer no código pela variável de ambiente LEAD_WEBHOOK_URL no Vercel.
O envio passa pelo servidor (e não direto do navegador) para não depender de CORS no n8n nem expor a URL no JS.

Campos enviados ao n8n (JSON): formulario ("atacado"), nome, telefone, telefoneDigitos (com 55), motivo (sempre em português), materiais, contexto (de qual botão veio, ex.: "Cartão de produto: Placa ST"), origem, idioma, pagina, referrer, utm_* / gclid / fbclid quando houver, enviadoEm.

Proteções: campo-isca contra robôs (site) e validação no servidor. O GTM recebe o evento lead_atacado no dataLayer quando o envio dá certo.

10. Responsividade e adaptação para dispositivos móveis

O catálogo original era apresentado como uma prancha com largura de 1440px e grades predominantemente fixas.

Essa estrutura foi adaptada para funcionar em diferentes resoluções, desde telas maiores até dispositivos móveis com largura de 360px.

Ajustes realizados
Grades de produtos e marcas com comportamento adaptativo.
Estrutura de quatro colunas em telas maiores, duas em resoluções intermediárias e uma em telas estreitas, conforme o componente.
Cartões com dimensões e espaçamentos adaptáveis.
Menu mobile com gaveta lateral.
Tabelas com rolagem horizontal independente.
Imagens ajustadas para manter o enquadramento dentro dos cartões.
Redimensionamento de tipografia e espaçamentos.

As tabelas possuem rolagem própria, evitando que informações extensas provoquem rolagem horizontal em toda a página.

O objetivo foi preservar a legibilidade e a organização das informações sem comprometer a experiência em telas menores.

11. Semântica e acessibilidade

A estrutura HTML foi revisada para melhorar a organização semântica do documento.

As antigas estruturas que utilizavam elementos genéricos de grade para representar informações tabulares foram substituídas por elementos HTML apropriados.

Entre as melhorias realizadas:

Tabelas construídas com <table>, <thead>, <tbody> e <tr>.
Seções organizadas semanticamente com <section>.
Cartões estruturados com elementos apropriados.
Melhor separação entre conteúdo, apresentação e interação.

Essas alterações tornam o código mais organizado, facilitam a manutenção e melhoram a interpretação da página por navegadores e mecanismos de busca.

12. Histórico de versões

O projeto passou por uma primeira implementação que reproduzia o desenho do catálogo original e utilizava as fontes disponíveis no bundle React.

Essa primeira versão foi posteriormente substituída pela implementação atual e removida do repositório principal.

A versão anterior continua recuperável pelo commit:

9e10a03

Esse histórico pode ser consultado caso seja necessário recuperar algum componente, comportamento, informação ou recurso visual que não esteja presente na versão atual.

A implementação atual deve ser considerada a versão de referência para novas alterações.

13. Pendências e próximos passos

As funcionalidades principais da landing page estão implementadas. Entretanto, alguns pontos dependem de informações externas ou de decisões do cliente antes da publicação definitiva.

13.1. Criação do card no CRM

Status: a página já envia os pedidos ao webhook do n8n. Falta montar no n8n o fluxo que cria o card no CRM a partir dos campos descritos na seção 9.

13.2. Endereços exatos dos Centros de Distribuição

Status: aguardando confirmação.

Atualmente, os cartões direcionam para pesquisas no Google Maps utilizando o nome do Centro de Distribuição e sua cidade.

Para tornar os links mais precisos, é necessário receber o endereço completo ou o link compartilhável de cada unidade no Google Maps.

Após o recebimento, será necessário atualizar:

O campo mapa dos respectivos centros em content/catalogo.ts.
Os links href utilizados nos quatro cartões.

O objetivo é direcionar o visitante diretamente para o ponto correto, evitando resultados de pesquisa ambíguos.

13.3. WhatsApp

Removido da página: o atacado não tem número fixo, e o contato é feito pelo time a partir do card no CRM.

13.4. Política de Privacidade

Status: pendente de definição.

A LP de produtos da Fast possui referência a uma Política de Privacidade, mas esta landing page ainda não possui uma página específica para esse conteúdo.

Por esse motivo, o aviso não foi incluído no formulário atual.

Antes de iniciar campanhas de tráfego pago ou ampliar a captação de contatos, é importante definir:

Qual página de Política de Privacidade será utilizada.
Como o formulário informará o visitante sobre o tratamento dos dados.
Qual será o procedimento de consentimento e tratamento das informações coletadas.
13.5. Símbolo de marca registrada (®)

Status: comportamento atual definido.

No catálogo original, tanto Placo quanto Vertex apresentavam o símbolo ®.

Na implementação atual, somente Vertex exibe o símbolo.

Isso acontece porque a Placo passou a ser representada pelo arquivo de logotipo, substituindo o nome textual que anteriormente continha o símbolo.

A informação permanece no campo registrada, em content/catalogo.ts, mas o componente ignora esse campo quando existe um arquivo de logotipo para a marca.

Esse comportamento foi mantido intencionalmente.

14. Decisões já resolvidas — não reabrir sem solicitação

Alguns pontos foram investigados e definidos durante o desenvolvimento. Eles estão documentados aqui para evitar retrabalho e mudanças baseadas em suposições.

Vertex não possui logotipo independente

A ausência de um arquivo de logo da Vertex não é uma falha ou arquivo perdido.

A Vertex é uma linha de produtos da ADFORS/Saint-Gobain.

A documentação oficial da ADFORS apresenta as identidades visuais da ADFORS e da Saint-Gobain, sem uma identidade de marca independente para a Vertex.

A ficha da AECweb também identifica a Vertex como uma linha desenvolvida pela Adfors.

Decisão: manter o wordmark Vertex®.

Não substituir pela logo da ADFORS, pois isso faria o cartão identificar a fabricante em vez da linha de produtos comercializada.

Logos das demais fornecedoras

Caso o cliente solicite novamente a inclusão das outras marcas, os arquivos utilizados na versão anterior estão disponíveis em:

text
Downloads\VOLUCER\Institu Fast Franquias\public\marcas\


Atenção ao arquivo tekbond.webp:

O arquivo contém a inscrição SAINT-GOBAIN incorporada à própria arte.

Como a Tekbond é uma fabricante independente, essa associação visual está incorreta.

Antes de utilizar o arquivo, será necessário recortar ou corrigir a imagem para remover a identificação indevida.

Não utilizar a imagem como está.

15. Orientações para futuras manutenções

Para preservar a organização do projeto e evitar alterações desnecessárias, seguir estas recomendações:

Alterações no catálogo: editar content/catalogo.ts, sem inserir dados diretamente nos componentes.
Alterações no fluxo de cotação: components/Orcamento.tsx (formulário) e app/api/lead/route.ts (envio ao n8n).
Alterações visuais: centralizar os ajustes em app/globals.css.
Alterações na navegação: trabalhar em components/Header.tsx.
Alterações no formulário e captação de leads: trabalhar em components/Orcamento.tsx.
Alterações de SEO e domínio: verificar a constante SITE em app/layout.tsx.
Novas imagens: adicionar os arquivos à pasta correspondente dentro de public/.
Novas marcas: verificar primeiro se existe um logotipo oficial e se ele representa corretamente a marca ou linha de produtos.
Publicação: manter a aplicação na raiz do repositório para preservar a detecção automática do Next.js pela Vercel.
Resumo do estado atual

A landing page do Catálogo Fast foi reconstruída e organizada para funcionar como uma aplicação independente em Next.js 15.

A versão atual contempla:

Catálogo com 20 produtos e fotografias.
Seção de marcas com Placo e Vertex.
Identidade visual alinhada à LP de produtos da Fast.
Navegação responsiva com menu lateral mobile.
Centros de Distribuição com links para o Google Maps.
Formulário de cotação do atacado enviando ao webhook do n8n.
Botão flutuante "Pedir cotação".
SEO com domínio centralizado.
Estrutura semântica e responsiva.
Organização do conteúdo separada dos componentes visuais.

O que falta para a próxima etapa: montar no n8n a criação do card no CRM, confirmar os endereços dos quatro Centros de Distribuição e definir a Política de Privacidade.

Importante: a criação do card no CRM e as validações comerciais pendentes não devem ser consideradas concluídas. A aplicação está estruturada para recebê-las, mas dependem das informações e configurações externas correspondentes.
