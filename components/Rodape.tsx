'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { LOJAS_URL, SITE_URL } from '@/content/catalogo'
import { WHATSAPP } from '@/content/whatsapp'
import { useIdioma } from '@/i18n/contexto'
import type { Idioma } from '@/i18n'
import { POLITICAS, rotaPolitica } from '@/content/politicas'
import { useNavegacao } from './navegacao'

/**
 * Rodapé no mesmo desenho do site institucional (site-empresa-desenvolvimento,
 * components/layout/Footer.tsx): faixa cinza no topo, logo + slogan + redes à
 * esquerda, três colunas de links com ícones, e a linha final com as políticas.
 * A faixa do topo é a mesma newsletter: e-mail, confirmação (LGPD) e envio
 * ao mesmo webhook do institucional. Os links apontam para as seções desta página.
 */

const LOJA_ONLINE = 'https://shop.fastsistemasconstrutivos.com.br'
const EMAIL = 'atendimento@fastsistemasconstrutivos.com.br'
const site = (p: string) => new URL(p, SITE_URL).toString()

/* newsletter: o mesmo webhook e o mesmo formato de envio do institucional (utils/webhook.ts) */
const NEWSLETTER_URL = 'https://n8n.unitycompany.com.br/webhook/piperun/newsletter'
const UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'ttclid', 'igshid', 'gad_source', 'gad_campaignid']
function payloadNewsletter(email: string, idioma: Idioma) {
  const agora = new Date()
  const br = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    .format(agora).replace(',', ' -')
  const q = new URLSearchParams(window.location.search)
  return {
    id: 'FORMULARIO - SITE - NEWSLETTER - ',
    form_name: 'Newsletter',
    site: 'fastsistemasconstrutivos.com.br',
    origem: 'LP Atacado',
    name: '', email: email.trim(), phone_raw: '', phone_e164: '',
    page_url: window.location.href,
    submitted_at_iso: agora.toISOString(),
    submitted_at_br: br,
    ...Object.fromEntries(UTMS.map((k) => [k, q.get(k) ?? ''])),
    currentPageUrl: window.location.href,
    idioma,
  }
}
type Etapa = 'fechado' | 'consentimento' | 'enviando' | 'ok' | 'erro'

/* ícones no estilo Phosphor (regular), os mesmos do rodapé institucional */
const P = {
  fabrica: 'M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z',
  pacote: 'M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z',
  carrinho: 'M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z',
  loja: 'M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z',
  caminhao: 'M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z',
  coracao: 'M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z',
  casa: 'M240,208H224V136l2.34,2.34A8,8,0,0,0,237.66,127L139.31,28.68a16,16,0,0,0-22.62,0L18.34,127a8,8,0,0,0,11.32,11.31L32,136v72H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM48,120l80-80,80,80v88H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48Zm96,88H112V160h32Z',
  whatsapp: 'M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.870,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z',
  telefone: 'M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z',
  email: 'M228.44,89.34l-96-64a8,8,0,0,0-8.88,0l-96,64A8,8,0,0,0,24,96V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V96A8,8,0,0,0,228.44,89.34ZM96.72,152,40,192V111.53Zm16.37,8h29.82l56.63,40H56.46Zm46.19-8L216,111.53V192ZM128,41.61l81.91,54.61-67,47.78H113.11l-67-47.78Z',
  envelope: 'M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z',
}

function Ic({ d, children }: { d?: string; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      {d ? <path d={d} /> : children}
    </svg>
  )
}

/* ícones de traço para o que o rodapé institucional não tem (placas, cantoneira, lã...) */
const traco = { fill: 'none', stroke: 'currentColor', strokeWidth: 16, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const IcPlacas = () => <Ic><g {...traco}><rect x="40" y="56" width="128" height="160" rx="8" /><path d="M88 40h120a8 8 0 0 1 8 8v144" /></g></Ic>
const IcCanto = () => <Ic><g {...traco}><path d="M64 40v152h152" /><path d="M104 40v112h112" /></g></Ic>
const IcLa = () => <Ic><g {...traco}><path d="M32 96c32-32 64 32 96 0s64 32 96 0" /><path d="M32 160c32-32 64 32 96 0s64 32 96 0" /></g></Ic>
const IcFicha = () => <Ic><g {...traco}><rect x="48" y="32" width="160" height="192" rx="8" /><path d="M88 88h80M88 128h80M88 168h48" /></g></Ic>
const IcDuvida = () => <Ic><g {...traco}><circle cx="128" cy="128" r="96" /><path d="M104 104a24 24 0 1 1 32 22.6c-5 1.8-8 6.3-8 11.4v6" /></g><circle cx="128" cy="180" r="12" /></Ic>

type Link = { rotulo: string; href: string; icone: ReactNode; fora?: boolean }

/* textos em português (chaves do dicionário); traduzidos na renderização */
const colunas = (wa: (msg: string) => string, siteUrl: string, lojasUrl: string): { titulo: string; links: Link[] }[] => [
  {
    titulo: 'Materiais',
    links: [
      { rotulo: 'Placas Placo', href: '#placo', icone: <IcPlacas /> },
      { rotulo: 'Perfis Max Steel', href: '#perfis', icone: <Ic d={P.fabrica} /> },
      { rotulo: 'Acabamento Vertex', href: '#vertex', icone: <IcCanto /> },
      { rotulo: 'Massas e fitas', href: '#complementos', icone: <Ic d={P.pacote} /> },
      { rotulo: 'Isolamento', href: '#isolamento', icone: <IcLa /> },
      { rotulo: 'Ficha técnica', href: '#tecnico', icone: <IcFicha /> },
    ],
  },
  {
    titulo: 'Atacado',
    links: [
      { rotulo: 'Como comprar', href: '#como-comprar', icone: <Ic d={P.carrinho} /> },
      { rotulo: 'Centros de Distribuição', href: '#cds', icone: <Ic d={P.caminhao} /> },
      { rotulo: 'Sobre a Fast', href: '#sobre', icone: <Ic d={P.coracao} /> },
      { rotulo: 'Perguntas frequentes', href: '#contato', icone: <IcDuvida /> },
    ],
  },
  {
    titulo: 'Atendimento',
    links: [
      { rotulo: 'WhatsApp do atacado', href: wa('Olá! Vi o contato no rodapé da página de atacado e quero uma cotação.'), icone: <Ic d={P.whatsapp} />, fora: true },
      { rotulo: '+55 (21) 99288-2282', href: `tel:+${WHATSAPP}`, icone: <Ic d={P.telefone} /> },
      { rotulo: 'E-mail', href: `mailto:${EMAIL}`, icone: <Ic d={P.email} /> },
      { rotulo: 'Nossas lojas', href: lojasUrl, icone: <Ic d={P.loja} />, fora: true },
      { rotulo: 'Loja online', href: LOJA_ONLINE, icone: <Ic d={P.carrinho} />, fora: true },
    ],
  },
]

const REDES = [
  { nome: 'Facebook', href: 'https://www.facebook.com/fastdrywalloficial', cor: '#0866ff', vb: '0 0 512 512', d: 'M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z' },
  { nome: 'Instagram', href: 'https://www.instagram.com/fastsistemasconstrutivo/', cor: '#fff', vb: '0 0 448 512', d: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z' },
  { nome: 'YouTube', href: 'https://www.youtube.com/@fastsistemasconstrutivos', cor: '#ff0000', vb: '0 0 576 512', d: 'M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z' },
  { nome: 'LinkedIn', href: 'https://www.linkedin.com/company/fast-drywall-steel-frame/', cor: '#0a66c2', vb: '0 0 448 512', d: 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z' },
]

/* políticas: páginas desta própria LP, /politicas/<pt> e /es/politicas/<es> (content/politicas.ts) */
const politica = rotaPolitica

export default function Rodape() {
  const { idioma, t, wa } = useIdioma()
  const { ancora } = useNavegacao()
  const COLUNAS = colunas(wa, idioma === 'es' ? site('es/') : SITE_URL, idioma === 'es' ? site('es/tiendas/') : LOJAS_URL)
  const [email, setEmail] = useState('')
  const [etapa, setEtapa] = useState<Etapa>('fechado')

  useEffect(() => {
    if (etapa === 'fechado') return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && etapa !== 'enviando') setEtapa('fechado') }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [etapa])

  async function confirmar() {
    setEtapa('enviando')
    const t0 = performance.now()
    try {
      const r = await fetch(NEWSLETTER_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify([payloadNewsletter(email, idioma)]) })
      if (!r.ok) throw new Error()
      await new Promise((ok) => setTimeout(ok, Math.max(0, 1200 - (performance.now() - t0))))
      setEtapa('ok')
      window.setTimeout(() => { setEtapa('fechado'); setEmail('') }, 2000)
    } catch {
      setEtapa('erro')
    }
  }

  return (
    <footer className="ftr wrap" role="contentinfo">
      <div className="ftr__faixa">
        <div className="ftr__faixa-txt">
          <h2 id="ftr-news">{t('Fique por dentro')}</h2>
          <p id="ftr-news-desc">{t('Cadastre o seu e-mail e receba novidades e promoções exclusivas.')}</p>
        </div>
        <form
          className="ftr__form" aria-labelledby="ftr-news" aria-describedby="ftr-news-desc"
          onSubmit={(e) => { e.preventDefault(); if (email.trim()) setEtapa('consentimento') }}
        >
          <label className="ftr__campo">
            <span className="sr-only">{t('Seu e-mail para newsletter')}</span>
            <input type="email" required autoComplete="email" placeholder={t('Digite seu e-mail...')} value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
            <Ic d={P.envelope} />
          </label>
          <button type="submit" className="ftr__enviar">{t('Enviar')}</button>
        </form>
      </div>

      {etapa !== 'fechado' && (
        <>
          <div className="ftr__fundo" onClick={() => etapa !== 'enviando' && setEtapa('fechado')} />
          <div className="ftr__modal" role="dialog" aria-modal="true" aria-label={t('Consentimento para newsletter')}>
            {etapa === 'consentimento' && (
              <>
                <h3>{t('Confirme e receba novidades da Fast')}</h3>
                <p>
                  {t('Ao prosseguir, você confirma que leu e concorda com a nossa')}{' '}
                  <a href={politica(idioma, 'privacidade')} target="_blank" rel="noopener noreferrer">{t('Política de Privacidade')}</a>{t(', os')}{' '}
                  <a href={politica(idioma, 'termos')} target="_blank" rel="noopener noreferrer">{t('Termos de Uso')}</a>{t(' e a')}{' '}
                  <a href={politica(idioma, 'cookies')} target="_blank" rel="noopener noreferrer">{t('Política de Cookies')}</a>.
                </p>
                <div className="ftr__modal-bts">
                  <button type="button" className="ftr__enviar" onClick={confirmar} autoFocus>{t('Concordo e enviar')}</button>
                  <button type="button" className="ftr__cancelar" onClick={() => setEtapa('fechado')}>{t('Cancelar')}</button>
                </div>
              </>
            )}
            {etapa === 'enviando' && <p className="ftr__modal-st"><span className="ftr__spin" aria-hidden="true" />{t('1 segundo, estamos validando suas informações')}</p>}
            {etapa === 'ok' && <p className="ftr__modal-st" role="status">{t('Perfeito, enviado com sucesso!')}</p>}
            {etapa === 'erro' && (
              <>
                <p className="ftr__modal-st" role="alert">{t('Não foi possível registrar sua inscrição. Tente novamente em alguns instantes.')}</p>
                <div className="ftr__modal-bts">
                  <button type="button" className="ftr__enviar" onClick={() => setEtapa('consentimento')}>{t('Tentar novamente')}</button>
                  <button type="button" className="ftr__cancelar" onClick={() => setEtapa('fechado')}>{t('Fechar')}</button>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <div className="ftr__linha" role="separator" aria-hidden="true" />

      <div className="ftr__nav">
        <div className="ftr__empresa">
          <img src="/logo-fast-2026.webp" alt={t('Fast Sistemas Construtivos')} width={943} height={240} loading="lazy" />
          <p>{t('Inovação construtiva, confiança garantida.')}</p>
          <ul className="ftr__redes" aria-label={t('Redes sociais')}>
            {REDES.map((r) => (
              <li key={r.nome}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`${t('Seguir no')} ${r.nome} ${t('(abre em nova aba)')}`}>
                  <span className={`ftr__rede ftr__rede--${r.nome.toLowerCase()}`} style={{ color: r.cor }} aria-hidden="true">
                    <svg viewBox={r.vb} fill="currentColor"><path d={r.d} /></svg>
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
        <p>{t('© 2026 Fast Sistemas Construtivos. Todos os direitos reservados.')}</p>
        <ul aria-label={t('Políticas')}>
          {POLITICAS.map((p) => (
            <li key={p.rotulo}><a href={politica(idioma, p.pt)}>{t(p.rotulo)}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
