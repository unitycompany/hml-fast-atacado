import type { Metadata } from 'next'
import { Raiz } from './_raiz'

/* 404 do site todo. Como há dois layouts raiz (pt e es), o Next não teria layout para a 404
   e ela sairia sem GTM e sem as fontes; aqui ela passa pelo mesmo <Raiz> das outras páginas. */
export const metadata: Metadata = { title: 'Página não encontrada | Fast Sistemas Construtivos', robots: { index: false } }

export default function GlobalNotFound() {
  return (
    <Raiz idioma="pt">
      <main id="conteudo" className="wrap" style={{ minHeight: '70vh', display: 'grid', placeContent: 'center', gap: 16, textAlign: 'center' }}>
        <h1 style={{ font: '500 clamp(28px, 4vw, 40px)/1.1 var(--font-display)', color: 'var(--ink)' }}>Página não encontrada</h1>
        <p style={{ color: 'var(--muted)' }}>O endereço que você abriu não existe ou mudou de lugar.</p>
        <p><a className="btn" href="/">Voltar para o início</a></p>
      </main>
    </Raiz>
  )
}
