'use client'

import { useIdioma } from '@/i18n/contexto'
import type { CmsBanner } from '@/lib/cms'

/**
 * Banner do topo: a arte da campanha inteira, sem corte (largura total,
 * altura proporcional). O botão "Solicitar cotação no atacado" desenhado na
 * arte ganha um link real por cima, no mesmo lugar.
 * Celular (≤759px): arte vertical própria, com o link no botão dela.
 *
 * CMS FAST: em português, a arte do computador, o título (h1) e o texto alternativo
 * vêm do banner cadastrado no painel do CMS (prop `cms`). Como a arte do CMS pode ter
 * outro desenho, nela o banner inteiro vira o link de cotação. Sem banner no CMS (ou
 * com o CMS fora do ar), vale a arte fixa abaixo. O celular e o espanhol continuam com
 * as artes do código: o CMS ainda não guarda arte vertical nem versão em espanhol.
 */
export default function BannerAtacado({ cms }: { cms?: CmsBanner | null }) {
  const { idioma, t, orc } = useIdioma()
  const sufixo = idioma === 'es' ? '-es' : ''
  const doCms = idioma === 'pt' && cms?.image_url ? cms : null
  const titulo = idioma === 'pt' && cms?.title ? cms.title : `${t('Fast Atacado')}: ${t('atacado de construção a seco')}`
  return (
    <div className="bn" data-cta-local="banner">
      <h1 className="sr-only">{titulo}</h1>
      <div className="bn__arte">
        <picture>
          {/* celular: arte vertical própria (900×1600) */}
          <source media="(max-width: 759px)" srcSet={`/img/banner-atacado-mobile${sufixo}.webp`} width={900} height={1600} />
          <img
            src={doCms?.image_url ?? `/img/banner-atacado${sufixo}.webp`}
            width={2000}
            height={668}
            alt={
              doCms?.alt_text ||
              t('Fast Sistemas Construtivos: atacado de construção a seco. Drywall, steel frame e acústica para compras em volume. Marcas Ruffino, Ecoframe, Placo, Brasilit, Adfors, Ecophon, Quartzolit e Isover.')
            }
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <a
          className={doCms ? 'bn__cta bn__cta--inteiro' : 'bn__cta'}
          href={orc('Banner principal')}
          aria-label={t('Pedir cotação no atacado')}
        />
      </div>
    </div>
  )
}
