'use client'

import { CDS, LOJAS_URL } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'
import { IconePin, IconeSeta, IconeWhatsApp } from './ui'
import Perguntas from './Perguntas'

/**
 * Fale com a Fast + perguntas frequentes.
 * As perguntas usam termos que o público busca no Google ("o que é drywall",
 * "guia e montante", "lã de vidro ou lã de rocha", "placa de drywall preço",
 * "onde comprar drywall") e vão também como dados estruturados (FAQPage).
 */

/* textos em português (chaves do dicionário); a resposta com os CDs usa o marcador {cds} */
const PERGUNTAS: { p: string; r: string }[] = [
  {
    p: 'O que é drywall?',
    r: 'Drywall é o sistema de construção a seco em que placas de gesso acartonado são parafusadas numa estrutura de perfis de aço galvanizado (guias e montantes). Serve para parede, forro e revestimento, com obra mais limpa e rápida que a alvenaria.',
  },
  {
    p: 'Qual a diferença entre guia e montante de drywall?',
    r: 'A guia é o perfil fixado no piso e no teto. O montante é o perfil vertical encaixado nas guias, onde as placas são parafusadas. Os dois existem em 48, 70 e 90 mm, e essa medida define a espessura da parede.',
  },
  {
    p: 'Qual placa de drywall usar em cada ambiente?',
    r: 'Placa ST para áreas secas; placa RU, resistente à umidade, para banheiros, cozinhas e áreas com umidade intermitente; placa RF para exigência de resistência ao fogo; e Glasroc X para fachadas e áreas externas.',
  },
  {
    p: 'Lã de vidro ou lã de rocha: qual escolher?',
    r: 'As duas fazem isolamento acústico e térmico no miolo da parede de drywall e do forro. A lã de rocha é mais densa e suporta temperaturas mais altas; a lã de vidro é mais leve e fácil de manusear. A lã de PET é a opção em poliéster reciclado. O time Fast indica a melhor para o seu projeto.',
  },
  {
    p: 'Qual a diferença entre perfil de drywall e perfil de steel frame?',
    r: 'Os perfis para drywall formam paredes e forros internos, sem função estrutural. Os perfis para steel frame (light steel frame) têm aço mais espesso e formam a estrutura da edificação.',
  },
  {
    p: 'Como funciona o preço da placa de drywall no atacado?',
    r: 'O preço depende do volume, da linha da placa e do Centro de Distribuição de onde o material sai. Envie a lista da obra pelo WhatsApp e receba a cotação.',
  },
  {
    p: 'Onde comprar drywall no atacado?',
    r: 'Direto com a Fast, pelo WhatsApp do atacado. Informe o CEP da obra e a lista de materiais: a cotação sai do Centro de Distribuição mais próximo ({cds}).',
  },
]

const LISTA_CDS = CDS.map((c) => `${c.municipio}/${c.sigla}`).join(', ')

export default function Contato() {
  const { idioma, t, wa } = useIdioma()
  const perguntas = PERGUNTAS.map(({ p, r }) => ({ p: t(p), r: t(r).replace('{cds}', LISTA_CDS) }))
  const faqJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: idioma === 'es' ? 'es' : 'pt-BR',
    mainEntity: perguntas.map(({ p, r }) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })),
  })
  const lojas = idioma === 'es' ? 'https://www.fastsistemasconstrutivos.com.br/es/tiendas/' : LOJAS_URL

  return (
    <section className="section section--tint ct" id="contato">
      <div className="wrap">
        <div className="ct__topo">
          <div>
            <span className="eyebrow">{t('Fale com a Fast')}</span>
            <h2 className="h2">{t('Fornecedor de drywall e steel frame para a sua empresa')}</h2>
            <p className="lead">
              {t('Orientação técnica para especificar e condições de atacado para comprar placas, perfis, massas e isolamento.')}
            </p>
          </div>

          <ul className="ct__canais">
            <li>
              <a href={wa('Olá! Vim pela página de atacado e quero falar com o time Fast.')} target="_blank" rel="noopener">
                <span className="ct__ic"><IconeWhatsApp /></span>
                <span className="ct__txt"><small>{t('WhatsApp do atacado')}</small><strong>{t('Falar com o time Fast')}</strong></span>
                <IconeSeta />
              </a>
            </li>
            <li>
              <a href="#cds">
                <span className="ct__ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 21V9l9-5 9 5v12" /><path d="M7 21v-7h10v7M7 17h10" />
                  </svg>
                </span>
                <span className="ct__txt"><small>{CDS.length} {t('Centros de Distribuição')}</small><strong>{t('Achar o mais perto da obra')}</strong></span>
                <IconeSeta />
              </a>
            </li>
            <li>
              <a href={lojas} target="_blank" rel="noopener">
                <span className="ct__ic"><IconePin /></span>
                <span className="ct__txt"><small>{t('Rede de lojas Fast')}</small><strong>{t('Encontrar uma loja')}</strong></span>
                <IconeSeta />
              </a>
            </li>
          </ul>
        </div>

        <div className="ct__faq">
          <Perguntas itens={perguntas} />
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJson }} />
    </section>
  )
}
