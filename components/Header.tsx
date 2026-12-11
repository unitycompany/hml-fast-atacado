'use client'

import { useEffect, useState } from 'react'
import { NAV } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'
import { IconePin } from './ui'
import { Acabamento, Fabrica, Fechar, Isolamento, Menu, Pacote, Placas, Seta } from './icones'
import { useNavegacao } from './navegacao'
import { aoMudarPedido, lerPedido } from '@/lib/pedido'

/**
 * Header e painel do menu — réplica do www, portada da LP de produtos.
 * Desktop (≥1080px): logo à esquerda, seções ao centro, ação à direita.
 * Abaixo disso, o botão "Menu" abre o painel.
 */

/* mesmas bandeiras do seletor do institucional (Bandeiras.tsx) */
const bandeira = { width: 18, height: 13, viewBox: '0 0 28 20', 'aria-hidden': true, focusable: false, className: 'bandeira' } as const
function BandeiraBrasil() {
  return (
    <svg {...bandeira}>
      <rect width="28" height="20" fill="#009739" />
      <path d="M14 2.6 25.6 10 14 17.4 2.4 10Z" fill="#FEDD00" />
      <circle cx="14" cy="10" r="4.1" fill="#012169" />
      <path d="M10.2 8.4a4.1 4.1 0 0 1 7.6 1.1 9 9 0 0 0-7.6-1.1Z" fill="#fff" />
    </svg>
  )
}
function BandeiraParaguai() {
  return (
    <svg {...bandeira}>
      <rect width="28" height="20" fill="#D52B1E" />
      <rect y="6.67" width="28" height="6.66" fill="#fff" />
      <rect y="13.33" width="28" height="6.67" fill="#0038A8" />
      <circle cx="14" cy="10" r="2.5" fill="#fff" stroke="#1F7A3A" strokeWidth="0.8" />
      <circle cx="14" cy="10" r="0.9" fill="#FEDD00" />
    </svg>
  )
}

export default function Header() {
  const { idioma, t, orc } = useIdioma()
  const outro = idioma === 'pt' ? 'es' : 'pt'
  const { emHome, ancora, rotaOutroIdioma } = useNavegacao()
  const [aberto, setAberto] = useState(false)
  // itens no carrinho do pedido de revenda (lib/pedido.ts)
  const [noPedido, setNoPedido] = useState(0)
  useEffect(() => {
    setNoPedido(lerPedido().length)
    return aoMudarPedido((itens) => setNoPedido(itens.length))
  }, [])
  const [ativo, setAtivo] = useState('')
  // fora da home (políticas) não há banner: o header já nasce como barra branca
  const [rolou, setRolou] = useState(!emHome)

  // sobre o banner (.fa) o header é um degradê branco que se funde no fundo;
  // depois do banner vira uma barra branca de vidro com sombra curta, que
  // funciona também sobre as seções escuras
  useEffect(() => {
    if (!emHome) { setRolou(true); return }
    const aoRolar = () => {
      const fa = document.querySelector<HTMLElement>('.fa, .bn')
      const limite = fa ? fa.getBoundingClientRect().bottom + window.scrollY - 120 : 8
      setRolou(window.scrollY > limite)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [emHome])

  // destaca no menu a seção que está no meio da tela
  useEffect(() => {
    let quadro = 0
    const calcular = () => {
      quadro = 0
      const meio = window.innerHeight * 0.45
      let achou = ''
      for (const n of NAV) {
        const el = document.querySelector<HTMLElement>(n.href)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= meio && r.bottom > meio) achou = n.href
      }
      setAtivo(achou)
    }
    const aoRolar = () => { if (!quadro) quadro = requestAnimationFrame(calcular) }
    calcular()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => { cancelAnimationFrame(quadro); window.removeEventListener('scroll', aoRolar); window.removeEventListener('resize', aoRolar) }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', aberto)
    return () => document.body.classList.remove('menu-open')
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === 'Escape') setAberto(false)
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  const BandeiraAtual = idioma === 'pt' ? BandeiraBrasil : BandeiraParaguai
  const BandeiraOutro = outro === 'pt' ? BandeiraBrasil : BandeiraParaguai
  const idiomaDestino = outro === 'pt' ? 'pt-BR' : 'es'
  const seletorIdioma = (
    <a
      className="idioma"
      href={rotaOutroIdioma}
      hrefLang={idiomaDestino}
      lang={idiomaDestino}
      aria-label={outro === 'es' ? 'Ver el sitio en español' : 'Ver o site em português'}
    >
      <span className="idioma__atual"><BandeiraAtual />{idioma === 'pt' ? 'BR' : 'ES'}</span>
      <span className="idioma__outro"><BandeiraOutro />{outro === 'pt' ? 'BR' : 'ES'}</span>
    </a>
  )

  return (
    <>
      <header className={rolou ? 'hdr is-scrolled' : 'hdr'} id="hdr">
        {/* Ordem do DOM = ordem visual: logo à esquerda, Menu no canto direito. */}
        <div className="hdr__in">
          <a className="brand" href={ancora('#top')} aria-label={t('Fast Sistemas Construtivos, início')}>
            <img src="/logo-fast-2026.webp" alt="Fast Sistemas Construtivos" width={943} height={240} />
          </a>

          <nav className="hnav" aria-label={t('Seções do catálogo')}>
            <ul>
              {NAV.map((i) => (
                <li key={i.href}>
                  <a href={ancora(i.href)} aria-current={ativo === i.href ? 'true' : undefined}>{t(i.label)}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* direita, como no institucional: idioma + Cotar no atacado */}
          <div className="hdr__acoes">
            {seletorIdioma}
            <a className="hdr__link" href={orc('Header')} aria-label={noPedido ? t('Meu pedido: {n} produtos').replace('{n}', String(noPedido)) : t('Montar pedido de revenda')}>
              <span className="hdr__cotar">
                <span className="hdr__txt">{noPedido ? t('Meu pedido') : t('Montar pedido')}</span>
                {noPedido > 0 && <span className="hdr__qtd" aria-hidden="true">{noPedido}</span>}
                <Seta />
              </span>
            </a>
          </div>

          <button
            className="menu-btn"
            type="button"
            id="menu-btn"
            aria-expanded={aberto}
            aria-controls="menu"
            aria-label={t(aberto ? 'Fechar' : 'Menu')}
            onClick={() => setAberto((v) => !v)}
          >
            <span className="menu-btn__icon" aria-hidden="true">
              <Menu className="i-open" />
              <Fechar className="i-close" />
            </span>
            <span className="menu-btn__label" aria-hidden="true">
              <span className="label-menu">{t('Menu')}</span>
              <span className="label-close">{t('Fechar')}</span>
            </span>
          </button>
        </div>
      </header>

      <div className={aberto ? 'menu is-open' : 'menu'} id="menu">
        <div className="menu__scrim" data-fechar-menu onClick={() => setAberto(false)} />
        <nav className="menu__panel" aria-label={t('Menu principal')} onClick={() => setAberto(false)}>
          <div className="wrap menu__grid">
            <div className="menu__idioma">
              <span>Idioma</span>
              {seletorIdioma}
            </div>
            <div className="menu__group">
              <p className="menu__title">{t('Materiais')}</p>
              <ul>
                <li>
                  <a className="menu__item" href={ancora('#placo')}>
                    <span className="menu__ic"><Placas cor="#2e3337" /></span>
                    <span><b>Placo</b><small>{t('Placas de gesso: Flex, Antiumidade, Antifogo, Performance e Clima')}</small></span>
                  </a>
                </li>
                <li>
                  <a className="menu__item" href={ancora('#perfis')}>
                    <span className="menu__ic"><Fabrica cor="#2e3337" /></span>
                    <span><b>{t('Perfis Max Steel')}</b><small>{t('Guias e montantes para drywall e steel frame')}</small></span>
                  </a>
                </li>
                <li>
                  <a className="menu__item" href={ancora('#vertex')}>
                    <span className="menu__ic"><Acabamento cor="#2e3337" /></span>
                    <span><b>{t('Acabamento Vertex')}</b><small>{t('Cantoneiras, juntas, pingadeiras, fitas e tabicas')}</small></span>
                  </a>
                </li>
                <li>
                  <a className="menu__item" href={ancora('#complementos')}>
                    <span className="menu__ic"><Pacote cor="#2e3337" /></span>
                    <span><b>{t('Massas e fitas')}</b><small>{t('Massa Placomix, basecoat, fitas e espuma expansiva')}</small></span>
                  </a>
                </li>
                <li>
                  <a className="menu__item" href={ancora('#isolamento')}>
                    <span className="menu__ic"><Isolamento cor="#2e3337" /></span>
                    <span><b>{t('Isolamento')}</b><small>{t('Lã de vidro, lã de PET e lã de rocha')}</small></span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="menu__group">
              <p className="menu__title">Fast</p>
              <ul>
                <li>
                  <a className="menu__item" href={ancora('#cds')}>
                    <span className="menu__ic menu__ic--pin"><IconePin /></span>
                    <span><b>{t('Centros de Distribuição')}</b><small>{t('4 CDs diretos de fábrica')}</small></span>
                  </a>
                </li>
              </ul>
              <a className="btn menu__cta" href={orc('Menu')}>
                {noPedido ? `${t('Meu pedido')} (${noPedido})` : t('Montar pedido de revenda')}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
