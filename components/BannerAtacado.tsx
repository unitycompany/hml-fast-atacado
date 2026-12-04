'use client'

import { useIdioma } from '@/i18n/contexto'

/**
 * Banner do topo: a arte da campanha inteira, sem corte (largura total,
 * altura proporcional). O botão "Solicitar cotação no atacado" desenhado na
 * arte ganha um link real por cima, no mesmo lugar.
 * Celular (≤759px): arte vertical própria, com o link no botão dela.
 */
export default function BannerAtacado() {
  const { idioma, t, wa } = useIdioma()
  const sufixo = idioma === 'es' ? '-es' : ''
  return (
    <div className="bn">
      <h1 className="sr-only">{t('Fast Atacado')}: {t('atacado de construção a seco')}</h1>
      <div className="bn__arte">
        <picture>
          {/* celular: arte vertical própria (900×1600) */}
          <source media="(max-width: 759px)" srcSet={`/img/banner-atacado-mobile${sufixo}.webp`} width={900} height={1600} />
          <img
            src={`/img/banner-atacado${sufixo}.webp`}
            width={2000}
            height={668}
            alt={t('Fast Sistemas Construtivos: atacado de construção a seco. Drywall, steel frame e acústica para compras em volume. Marcas Ruffino, Ecoframe, Placo, Brasilit, Adfors, Ecophon, Quartzolit e Isover.')}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <a
          className="bn__cta"
          href={wa('Olá! Vim pela página de atacado e quero uma cotação.')}
          target="_blank"
          rel="noopener"
          aria-label={t('Solicitar cotação no atacado pelo WhatsApp')}
        />
      </div>
    </div>
  )
}
