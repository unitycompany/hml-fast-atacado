import '@/app/politicas.css'
import { IdiomaProvider } from '@/i18n/contexto'
import { traduzir, type Idioma } from '@/i18n'
import Header from '@/components/Header'
import { Footer } from '@/components/Secoes'
import MenuPoliticas from './MenuPoliticas'

/**
 * Moldura das páginas de política: o mesmo Header e o mesmo rodapé da home,
 * com o índice das 5 políticas ao lado do texto (no celular, em cima).
 */
export default function LayoutPoliticas({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return (
    <IdiomaProvider idioma={idioma}>
      <a className="skip" href="#conteudo">{traduzir(idioma, 'Pular para o conteúdo')}</a>
      <Header />
      <div className="pol wrap">
        <aside className="pol__lado">
          <MenuPoliticas />
        </aside>
        <main className="pol__conteudo" id="conteudo">
          {children}
        </main>
      </div>
      <Footer />
    </IdiomaProvider>
  )
}
