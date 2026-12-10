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

import { siteDoCms } from '@/lib/cms'

/** a página inteira; as rotas / e /es só escolhem o idioma. O banner em português vem do CMS FAST. */
export default async function Pagina({ idioma }: { idioma: Idioma }) {
  const cms = idioma === 'pt' ? await siteDoCms() : null
  return (
    <IdiomaProvider idioma={idioma}>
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
    </IdiomaProvider>
  )
}
