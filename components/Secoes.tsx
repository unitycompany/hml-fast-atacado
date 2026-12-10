'use client'

import {
  ATALHOS,
  PLACO_GRUPOS,
  CDS,
} from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'
import BannerAtacado from './BannerAtacado'
import ProdutosSecao from './ProdutosSecao'
import FichaPerfis from './FichaPerfis'
import Marcas from './Marcas'
import { IconeSeta } from './ui'
import type { CmsBanner } from '@/lib/cms'

export function Hero({ bannerCms }: { bannerCms?: CmsBanner | null }) {
  const { t } = useIdioma()
  return (
    <section className="hero">
      <BannerAtacado cms={bannerCms} />

      <div className="wrap">
        <nav className="cats" data-cta-local="indice_catalogo" aria-label={t('Índice do catálogo')}>
          {ATALHOS.map((a) => {
            // contagens tiradas do próprio catálogo
            const apoio =
              a.href === '#placo' ? t('{n} placas Placo').replace('{n}', String(PLACO_GRUPOS.reduce((n, g) => n + g.produtos.length, 0)))
              : a.href === '#cds' ? t('{n} Centros de Distribuição no Brasil').replace('{n}', String(CDS.length))
              : t(a.apoio)
            return (
              <a className="cat" href={a.href} key={a.href}>
                <span className="cat__txt">
                  <strong>{t(a.titulo)}</strong>
                  <small>{apoio}</small>
                </span>
                <span className="cat__ir">
                  {t(a.acao)}
                  <IconeSeta />
                </span>
                <span className={a.icone ? 'cat__img cat__img--icone' : 'cat__img'}>
                  <img src={a.img} alt="" width={a.l} height={a.a} loading="lazy" />
                </span>
              </a>
            )
          })}
        </nav>
        <Marcas />
      </div>
    </section>
  )
}

export function Produtos() {
  const { t, orc } = useIdioma()
  return (
    <>
      <section className="section section--tint" id="produtos">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">{t('Produtos do atacado')}</span>
              <h2 className="h2">{t('Placas de drywall, perfis e complementos no atacado')}</h2>
            </div>
            <p className="lead">{t('Placas de gesso acartonado, guia e montante para drywall, perfis para steel frame, massa, fita telada, lã de vidro e lã de rocha. Escolha a categoria e peça a sua cotação.')}</p>
          </div>

          <ProdutosSecao />
        </div>

        {/* faixa de orçamento de ponta a ponta, colada no fim da seção */}
        <div className="dw-cta">
          <div className="dw-cta__in wrap">
            <div>
              <span className="dw-cta__selo">{t('Atacado Fast')}</span>
              <h3>{t('Precisa de volume para a obra inteira?')}</h3>
              <p>{t('Fale com o time do atacado e receba condições comerciais para o seu projeto.')}</p>
            </div>
            <a
              className="btn btn--light"
              href={orc('Faixa: volume para a obra inteira')}
            >
              {t('Falar com o atacado')}
            </a>
          </div>
        </div>
      </section>

      <section className="section wrap" id="tecnico">
        <div className="sec-head sec-head--simples">
          <div>
            <span className="eyebrow">{t('Max Steel: ficha técnica')}</span>
            <h2 className="h2">{t('Medidas de guia e montante e quantidade por palete')}</h2>
          </div>
        </div>
        <p className="pl-apoio">{t('Escolha a linha e veja medidas, quantidade por palete, galvanização e espessura do aço.')}</p>
        <FichaPerfis />
      </section>
    </>
  )
}

export { default as ComoComprar } from './ComoComprar'

export { default as SobreFast } from './SobreFast'

export { default as CentrosDistribuicao } from './CentrosDistribuicao'

export { default as Contato } from './Contato'

export { default as Footer } from './Rodape'
