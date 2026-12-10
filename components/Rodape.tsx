'use client'

import type { ReactNode } from 'react'
import { LOJAS_URL, SITE_URL } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'
import { POLITICAS, rotaPolitica } from '@/content/politicas'
import { useNavegacao } from './navegacao'
import { useConteudo } from './ConteudoCms'
import { Acabamento, Caminhao, Carrinho, Coracao, Duvida, Email, Fabrica, Ficha, Isolamento, Loja, Orcamento, Pacote, Placas } from './icones'

/**
 * Rodapé no mesmo desenho do site institucional (site-empresa-desenvolvimento,
 * components/layout/Footer.tsx): logo + slogan + redes à
 * esquerda, três colunas de links com ícones, e a linha final com as políticas.
 * Sem newsletter (removida a pedido do cliente em 07/12/2026). Fundo cinza de
 * ponta a ponta, emendando no cinza da seção de contato. Os links apontam para
 * as seções desta página.
 */

/* e-mail, loja online, redes e textos vêm do CMS FAST (content/editavel.ts) */
const site = (p: string) => new URL(p, SITE_URL).toString()

/* ícones: Hugeicons (components/icones.tsx) */
type Link = { rotulo: string; href: string; icone: ReactNode; fora?: boolean }

/* textos em português (chaves do dicionário); traduzidos na renderização */
const colunas = (orc: (contexto?: string) => string, siteUrl: string, lojasUrl: string, EMAIL: string, LOJA_ONLINE: string): { titulo: string; links: Link[] }[] => [
  {
    titulo: 'Materiais',
    links: [
      { rotulo: 'Placas Placo', href: '#placo', icone: <Placas /> },
      { rotulo: 'Perfis Max Steel', href: '#perfis', icone: <Fabrica /> },
      { rotulo: 'Acabamento Vertex', href: '#vertex', icone: <Acabamento /> },
      { rotulo: 'Massas e fitas', href: '#complementos', icone: <Pacote /> },
      { rotulo: 'Isolamento', href: '#isolamento', icone: <Isolamento /> },
      { rotulo: 'Ficha técnica', href: '#tecnico', icone: <Ficha /> },
    ],
  },
  {
    titulo: 'Atacado',
    links: [
      { rotulo: 'Como comprar', href: '#como-comprar', icone: <Carrinho /> },
      { rotulo: 'Centros de Distribuição', href: '#cds', icone: <Caminhao /> },
      { rotulo: 'Sobre a Fast', href: '#sobre', icone: <Coracao /> },
      { rotulo: 'Perguntas frequentes', href: '#contato', icone: <Duvida /> },
    ],
  },
  {
    titulo: 'Atendimento',
    links: [
      { rotulo: 'Pedir cotação no atacado', href: orc('Rodapé'), icone: <Orcamento /> },
      { rotulo: 'E-mail', href: `mailto:${EMAIL}`, icone: <Email /> },
      { rotulo: 'Nossas lojas', href: lojasUrl, icone: <Loja />, fora: true },
      ...(LOJA_ONLINE ? [{ rotulo: 'Loja online', href: LOJA_ONLINE, icone: <Carrinho />, fora: true }] : []),
    ],
  },
]

const REDES = [
  { nome: 'Facebook', href: 'facebook', cor: '#0866ff', vb: '0 0 512 512', d: 'M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z' },
  { nome: 'Instagram', href: 'instagram', cor: '#fff', vb: '0 0 448 512', d: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z' },
  { nome: 'YouTube', href: 'youtube', cor: '#ff0000', vb: '0 0 576 512', d: 'M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z' },
  { nome: 'LinkedIn', href: 'linkedin', cor: '#0a66c2', vb: '0 0 448 512', d: 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z' },
]

/* políticas: páginas desta própria LP, /politicas/<pt> e /es/politicas/<es> (content/politicas.ts) */
const politica = rotaPolitica

export default function Rodape() {
  const { idioma, t, orc } = useIdioma()
  const { ancora } = useNavegacao()
  const r = useConteudo().rodape
  const COLUNAS = colunas(orc, idioma === 'es' ? site('es/') : SITE_URL, idioma === 'es' ? site('es/tiendas/') : LOJAS_URL, r.email, r.loja_online)
  // href da rede = chave do campo no CMS; rede sem endereço não aparece
  const redes = REDES.map((rede) => ({ ...rede, href: r[rede.href] })).filter((rede) => rede.href)

  return (
    <footer className="ftr wrap" role="contentinfo" data-fundo="cinza">
      <div className="ftr__linha" role="separator" aria-hidden="true" />

      <div className="ftr__nav">
        <div className="ftr__empresa">
          <img src="/logo-fast-2026.webp" alt={t('Fast Sistemas Construtivos')} width={943} height={240} loading="lazy" />
          <p>{t(r.slogan)}</p>
          <ul className="ftr__redes" aria-label={t('Redes sociais')}>
            {redes.map((rede) => (
              <li key={rede.nome}>
                <a href={rede.href} target="_blank" rel="noopener noreferrer" aria-label={`${t('Seguir no')} ${rede.nome} ${t('(abre em nova aba)')}`}>
                  <span className={`ftr__rede ftr__rede--${rede.nome.toLowerCase()}`} style={{ color: rede.cor }} aria-hidden="true">
                    <svg viewBox={rede.vb} fill="currentColor"><path d={rede.d} /></svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="ftr__rotas" aria-label={t('Menu do rodapé')}>
          {COLUNAS.map((c) => (
            <div className="ftr__menu" key={c.titulo}>
              <h3 id={`ftr-${c.titulo.toLowerCase()}`}>{t(c.titulo)}</h3>
              <ul aria-labelledby={`ftr-${c.titulo.toLowerCase()}`}>
                {c.links.map((l) => (
                  <li key={l.rotulo}>
                    <a href={ancora(l.href)} {...(l.fora ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {l.icone}
                      {l.rotulo.startsWith('+') ? l.rotulo : t(l.rotulo)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="ftr__linha" role="separator" aria-hidden="true" />

      <div className="ftr__fim">
        <p>{t(r.copyright)}</p>
        <ul aria-label={t('Políticas')}>
          {POLITICAS.map((p) => (
            <li key={p.rotulo}><a href={politica(idioma, p.pt)}>{t(p.rotulo)}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
