import '@/app/blog.css'
import { IdiomaProvider } from '@/i18n/contexto'
import { traduzir } from '@/i18n'
import Header from '@/components/Header'
import { Footer } from '@/components/Secoes'

/**
 * Moldura do blog: o mesmo Header e o mesmo rodapé da home (como nas políticas).
 * O blog é só em português: os artigos vêm do CMS FAST, que ainda não tem versão em espanhol.
 */
export default function LayoutBlog({ children }: { children: React.ReactNode }) {
  return (
    <IdiomaProvider idioma="pt">
      <a className="skip" href="#conteudo">{traduzir('pt', 'Pular para o conteúdo')}</a>
      <Header />
      <main className="blog wrap" id="conteudo" data-cta-local="blog">
        {children}
      </main>
      <Footer />
    </IdiomaProvider>
  )
}

/** "9 de dezembro de 2026" */
export function dataDoArtigo(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' })
}
