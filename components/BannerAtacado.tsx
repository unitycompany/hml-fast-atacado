'use client'

import { useIdioma } from '@/i18n/contexto'
import { useConteudo } from './ConteudoCms'
import { BANNER_PADRAO } from '@/content/editavel'

/**
 * Banner do topo: a arte da campanha inteira, sem corte (largura total,
 * altura proporcional). O botão "Solicitar cotação no atacado" desenhado na
 * arte ganha um link real por cima, no mesmo lugar.
 * Celular (≤759px): arte vertical própria, com o link no botão dela.
 *
 * CMS FAST: em português, as duas artes, o título (h1) e o texto alternativo vêm do
 * "Conteúdo da página" do painel (seção Banner principal, content/editavel.ts). Arte
 * trocada no CMS pode ter outro desenho, então nela o banner inteiro vira o link de
 * cotação. O espanhol continua com as artes do código (o CMS não guarda arte em espanhol).
 */
export default function BannerAtacado() {
  const { idioma, t, orc } = useIdioma()
  const { banner } = useConteudo()
  const pt = idioma === 'pt'
  const arte = pt ? banner.arte.url : '/img/banner-atacado-es.webp'
  const arteCelular = pt ? banner.arte_celular.url : '/img/banner-atacado-mobile-es.webp'
  const trocada = pt && (arte !== BANNER_PADRAO.arte || arteCelular !== BANNER_PADRAO.arte_celular)
  const titulo = pt && banner.titulo.trim() && banner.titulo !== BANNER_PADRAO.titulo
    ? banner.titulo
    : `${t('Fast Atacado')}: ${t('atacado de construção a seco')}`
  const alt = pt && banner.arte.alt !== BANNER_PADRAO.alt ? banner.arte.alt : t(BANNER_PADRAO.alt)
  return (
    <div className="bn" data-cta-local="banner">
      <h1 className="sr-only">{titulo}</h1>
      <div className="bn__arte">
        <picture>
          {/* celular: arte vertical própria (900×1600) */}
          <source media="(max-width: 759px)" srcSet={arteCelular} width={900} height={1600} />
          <img src={arte} width={2000} height={668} alt={alt} fetchPriority="high" decoding="async" />
        </picture>
        <a
          className={trocada ? 'bn__cta bn__cta--inteiro' : 'bn__cta'}
          href={orc('Banner principal')}
          aria-label={t('Pedir cotação no atacado')}
        />
      </div>
    </div>
  )
}
