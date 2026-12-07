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

/** a página inteira; as rotas / e /es só escolhem o idioma */
export default function Pagina({ idioma }: { idioma: Idioma }) {
  return (
    <IdiomaProvider idioma={idioma}>
      <a className="skip" href="#conteudo">{traduzir(idioma, 'Pular para o conteúdo')}</a>
      <Header />
      <main id="conteudo">
        <div id="top" />
        <Hero />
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
