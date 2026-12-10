'use client'

import { LOJAS_URL } from '@/content/catalogo'
import { useConteudo } from './ConteudoCms'
import { useIdioma } from '@/i18n/contexto'
import { IconeOrcamento, IconePin, IconeSeta } from './ui'
import Perguntas from './Perguntas'
import { Deposito } from './icones'

/**
 * Fale com a Fast + perguntas frequentes.
 * As perguntas usam termos que o público busca no Google ("o que é drywall",
 * "guia e montante", "lã de vidro ou lã de rocha", "placa de drywall preço",
 * "onde comprar drywall") e vão também como dados estruturados (FAQPage).
 */

/* perguntas, textos e CDs vêm do CMS FAST (content/editavel.ts); a resposta com os CDs usa o marcador {cds} */
export default function Contato() {
  const { idioma, t, orc } = useIdioma()
  const { contato: c, cds: CDS, perguntas: PERGUNTAS } = useConteudo()
  const LISTA_CDS = CDS.map((cd) => `${cd.municipio}/${cd.sigla}`).join(', ')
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
            <span className="eyebrow">{t(c.eyebrow)}</span>
            <h2 className="h2">{t(c.titulo)}</h2>
            <p className="lead">
              {t(c.lead)}
            </p>
          </div>

          <ul className="ct__canais">
            <li>
              <a href={orc('Fale com a Fast')}>
                <span className="ct__ic"><IconeOrcamento /></span>
                <span className="ct__txt"><small>{t(c.canal1_rotulo)}</small><strong>{t(c.canal1_acao)}</strong></span>
                <IconeSeta />
              </a>
            </li>
            <li>
              <a href="#cds">
                <span className="ct__ic">
                  <Deposito />
                </span>
                <span className="ct__txt"><small>{CDS.length} {t(c.canal2_rotulo)}</small><strong>{t(c.canal2_acao)}</strong></span>
                <IconeSeta />
              </a>
            </li>
            <li>
              <a href={lojas} target="_blank" rel="noopener">
                <span className="ct__ic"><IconePin /></span>
                <span className="ct__txt"><small>{t(c.canal3_rotulo)}</small><strong>{t(c.canal3_acao)}</strong></span>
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
