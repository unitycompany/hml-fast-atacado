'use client'

import { useEffect, useState } from 'react'
import { NAV } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'
import { IconePin } from './ui'
import { useNavegacao } from './navegacao'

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
  const { idioma, t, wa } = useIdioma()
  const outro = idioma === 'pt' ? 'es' : 'pt'
  const { emHome, ancora, rotaOutroIdioma } = useNavegacao()
  const [aberto, setAberto] = useState(false)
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
            <a className="hdr__link" href={wa('Olá! Vim pela página de atacado e quero uma cotação.')} target="_blank" rel="noopener" aria-label={t('Cotar no atacado pelo WhatsApp (abre em nova aba)')}>
              <span>{t('Cotar no atacado')}</span>
              <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" /></svg>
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
              <svg className="i-open" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" /></svg>
              <svg className="i-close" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" /></svg>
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
                    <svg className="menu__ic" viewBox="0 0 256 256" fill="#2e3337" aria-hidden="true"><path d="M216,42H40A14,14,0,0,0,26,56V200a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42ZM40,54H216a2,2,0,0,1,2,2V90H38V56A2,2,0,0,1,40,54ZM216,202H40a2,2,0,0,1-2-2V102H218v98A2,2,0,0,1,216,202Z" /></svg>
                    <span><b>Placo</b><small>{t('Placas de gesso: Flex, Antiumidade, Antifogo, Performance e Clima')}</small></span>
                  </a>
                </li>
                <li>
                  <a className="menu__item" href={ancora('#perfis')}>
                    <svg className="menu__ic" viewBox="0 0 256 256" fill="#353535" aria-hidden="true"><path d="M13,109.21l112,64a6,6,0,0,0,6,0l112-64a6,6,0,0,0,0-10.42l-112-64a6,6,0,0,0-6,0l-112,64a6,6,0,0,0,0,10.42Zm115-62.3L227.91,104,128,161.09,28.09,104ZM245.21,141a6,6,0,0,1-2.23,8.19l-112,64a6,6,0,0,1-6,0l-112-64a6,6,0,0,1,6-10.42l109,62.3,109-62.3A6,6,0,0,1,245.21,141Z" /></svg>
                    <span><b>{t('Perfis e acabamento')}</b><small>{t('Perfis Max Steel e acabamento Vertex')}</small></span>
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
              <a className="btn menu__cta" href={wa()} target="_blank" rel="noopener">
                {t('Pedir orçamento')}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
