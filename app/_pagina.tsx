import { IdiomaProvider } from '@/i18n/contexto'
import { traduzir, type Idioma } from '@/i18n'
import Header from '@/components/Header'
import Orcamento from '@/components/Orcamento'
import Toque from '@/components/Toque'
import {
  CentrosDistribuicao,
  Contato,
  Footer,
  Hero,
  Produtos,
  ComoComprar,
  SobreFast,
} from '@/components/Secoes'

import { paginaDoCms, siteDoCms } from '@/lib/cms'
import { montarConteudo } from '@/content/editavel'
import { ConteudoProvider } from '@/components/ConteudoCms'

/** a página inteira; as rotas / e /es só escolhem o idioma. O banner em português e as seções
    editáveis (content/editavel.ts) vêm do CMS FAST; sem CMS, vale o conteúdo do código. */
export default async function Pagina({ idioma }: { idioma: Idioma }) {
  const [cms, pagina] = await Promise.all([idioma === 'pt' ? siteDoCms() : null, paginaDoCms()])
  const conteudo = montarConteudo(pagina, idioma)
  return (
    <IdiomaProvider idioma={idioma}>
    <ConteudoProvider conteudo={conteudo}>
      <a className="skip" href="#conteudo">{traduzir(idioma, 'Pular para o conteúdo')}</a>
      <Header />
      <main id="conteudo">
        <div id="top" />
        <Hero bannerCms={cms?.banner} />
        <Produtos />
        <ComoComprar />
        <SobreFast />
        <CentrosDistribuicao />
        <Contato />
      </main>
      <Footer />
      <Orcamento />
      <Toque />
    </ConteudoProvider>
    </IdiomaProvider>
  )
}
