import type { Metadata } from 'next'
import { Suspense } from 'react'
import { DM_Sans, Manrope, Urbanist } from 'next/font/google'
import './globals.css'
import type { Idioma } from '@/i18n'
import { gtmHeadScript, idDoGtm } from '@/lib/gtm'
import { siteDoCms, urlDoContadorCms } from '@/lib/cms'
import ContadorCms from '@/components/ContadorCms'
import Rastreamento from '@/components/Rastreamento'
import AvisoCookies from '@/components/AvisoCookies'

/* As mesmas fontes do www.fastsistemasconstrutivos.com.br, servidas pelo próprio site.
   O globals.css lê --font-display / --font-body; aqui as variáveis apontam para elas. */
const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist', display: 'swap' })
const dmSans = DM_Sans({ subsets: ['latin'], axes: ['opsz'], variable: '--font-dm-sans', display: 'swap' })
/* Manrope: títulos das colunas e linha final do rodapé, como no institucional */
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

// Domínio público usado nas URLs canônicas e nas imagens de compartilhamento.
const SITE = 'https://atacado.fastsistemasconstrutivos.com.br'

const TITULO = 'Drywall e Steel Frame no Atacado | Fast Sistemas Construtivos'
const DESCRICAO =
  'Distribuidora de drywall e steel frame no atacado: placas de drywall Placo, guia e montante Max Steel, massa, fita telada, lã de vidro e lã de rocha em 4 Centros de Distribuição.'
function imagemCompartilhamento(arquivo: string, alt: string) {
  const url = new URL(`/img/${arquivo}`, SITE)
  return { url, secureUrl: url, width: 1200, height: 630, type: 'image/jpeg', alt }
}

const IMAGEM_PT = imagemCompartilhamento(
  'compartilhar-fast-atacado-v2.jpg',
  'Fast Atacado: soluções no atacado para construção a seco, drywall, steel frame e acústica.',
)

export const metadataPt: Metadata = {
  metadataBase: new URL(SITE),
  title: TITULO,
  description: DESCRICAO,
  icons: { icon: '/icon-fast.svg' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Fast Sistemas Construtivos',
    title: TITULO,
    description: DESCRICAO,
    images: [IMAGEM_PT],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRICAO, images: [IMAGEM_PT] },
}

const TITULO_ES = 'Drywall y Steel Frame al por mayor | Fast Sistemas Construtivos'
const DESCRICAO_ES =
  'Distribuidora de drywall y steel frame al por mayor: placas de drywall Placo, soleras y montantes Max Steel, masilla, cinta, lana de vidrio y lana de roca en 4 Centros de Distribución.'
const IMAGEM_ES = imagemCompartilhamento(
  'compartilhar-fast-mayorista-v2.jpg',
  'Fast Mayorista: soluciones al por mayor para construcción en seco, drywall, steel frame y acústica.',
)

export const metadataEs: Metadata = {
  ...metadataPt,
  title: TITULO_ES,
  description: DESCRICAO_ES,
  alternates: { canonical: '/es', languages: { 'pt-BR': '/', es: '/es' } },
  openGraph: { ...metadataPt.openGraph, locale: 'es_PY', url: '/es', title: TITULO_ES, description: DESCRICAO_ES, images: [IMAGEM_ES] },
  twitter: { card: 'summary_large_image', title: TITULO_ES, description: DESCRICAO_ES, images: [IMAGEM_ES] },
}
metadataPt.alternates = { canonical: '/', languages: { 'pt-BR': '/', es: '/es' } }

/** <html> das duas rotas (cada idioma tem o próprio layout raiz, para o lang sair certo no HTML).
    O ID do GTM vem do CMS FAST (Integrações); sem ele, vale o GTM_ID de lib/gtm.ts. */
export async function Raiz({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  const gtm = idDoGtm((await siteDoCms())?.tracking.google_tag)
  return (
    <html lang={idioma === 'es' ? 'es' : 'pt-BR'} className={`${urbanist.variable} ${dmSans.variable} ${manrope.variable}`}>
      <head>
        {/* Google Tag Manager — instalado só aqui, vale para todas as páginas (ver lib/gtm.ts) */}
        <script id="gtm-head" dangerouslySetInnerHTML={{ __html: gtmHeadScript(gtm) }} />
      </head>
      <body>
        <Suspense fallback={null}><ContadorCms endpoint={urlDoContadorCms()} /></Suspense>
        {children}
        <Rastreamento />
        <AvisoCookies idioma={idioma} />
      </body>
    </html>
  )
}
