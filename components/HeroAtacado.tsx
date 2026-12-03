'use client'

import { useCallback, useEffect, useRef, type CSSProperties } from 'react'
import { PARCEIRAS, slugProduto, VITRINE } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'
import LogoMarca from './LogoMarca'
import { IconeWhatsApp } from './ui'

const PASSO = 360 / VITRINE.length // graus entre um cartão e o próximo
const AUTO = -7 // giro automático, graus por segundo
const INCLINACAO = -9 // anel visto levemente de cima

/**
 * Hero "FAST ATACADO" — abertura no padrão da logo e vitrine 3D de produtos.
 * - Abertura (CSS): metades do losango se encaixam, FAST e ATACADO são
 *   revelados, entram texto e botões, os produtos surgem um a um.
 * - Vitrine (JS): gira sozinha; mouse em cima pausa; dá para arrastar
 *   (com inércia). No celular o anel vem primeiro e o texto depois.
 * - Clique num produto: o anel traz o cartão para a frente, ele "salta" e voa
 *   até o cartão do mesmo produto no catálogo enquanto a página rola até lá;
 *   o cartão de destino pisca em destaque.
 * - Com "reduzir movimento": sem giro automático e sem voo (só rola).
 */
export default function HeroAtacado() {
  const { t, wa } = useIdioma()
  const vitrine = useRef<HTMLDivElement>(null)
  const anel = useRef<HTMLDivElement>(null)
  const estado = useRef({
    angulo: 0,
    vel: AUTO,
    sobre: false,
    arrastando: false,
    moveu: false,
    xIni: 0,
    angIni: 0,
    ultimoX: 0,
    ultimoT: 0,
    tween: null as null | { de: number; para: number; t0: number; dur: number; fim?: () => void },
    ocupado: false,
    reduz: false,
  })

  const aplicar = useCallback(() => {
    if (anel.current) anel.current.style.transform = `rotateX(${INCLINACAO}deg) rotateY(${estado.current.angulo}deg)`
  }, [])

  useEffect(() => {
    const e = estado.current
    e.reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let antes = performance.now()
    const inicio = antes + (e.reduz ? 0 : 2000) // só gira depois da abertura
    const quadro = (agora: number) => {
      const dt = Math.min(0.05, (agora - antes) / 1000)
      antes = agora
      if (e.tween) {
        const t = Math.min(1, (agora - e.tween.t0) / e.tween.dur)
        const k = 1 - Math.pow(1 - t, 3)
        e.angulo = e.tween.de + (e.tween.para - e.tween.de) * k
        if (t >= 1) { const fim = e.tween.fim; e.tween = null; e.vel = 0; fim?.() }
      } else if (!e.arrastando && agora > inicio) {
        const alvo = e.sobre || e.ocupado || e.reduz ? 0 : AUTO
        e.vel += (alvo - e.vel) * Math.min(1, dt * 2.5) // inércia → volta ao giro normal
        e.angulo += e.vel * dt
      }
      aplicar()
      raf = requestAnimationFrame(quadro)
    }
    raf = requestAnimationFrame(quadro)
    return () => cancelAnimationFrame(raf)
  }, [aplicar])

  function girarPara(para: number, dur: number, fim?: () => void) {
    const e = estado.current
    e.tween = { de: e.angulo, para, t0: performance.now(), dur: e.reduz ? 1 : dur, fim }
  }

  /* ---- arrastar ---- */
  function aoApertar(ev: React.PointerEvent) {
    const e = estado.current
    if (e.ocupado) return
    e.arrastando = true; e.moveu = false; e.tween = null
    e.xIni = e.ultimoX = ev.clientX; e.angIni = e.angulo; e.ultimoT = performance.now()
  }
  function aoMover(ev: React.PointerEvent) {
    const e = estado.current
    if (!e.arrastando) return
    const dx = ev.clientX - e.xIni
    if (!e.moveu && Math.abs(dx) > 6) {
      e.moveu = true
      vitrine.current?.setPointerCapture(ev.pointerId)
      vitrine.current?.classList.add('is-arrastando')
    }
    if (!e.moveu) return
    const agora = performance.now()
    const graus = 0.35 // graus por pixel
    e.angulo = e.angIni + dx * graus
    const dtt = Math.max(1, agora - e.ultimoT) / 1000
    e.vel = ((ev.clientX - e.ultimoX) * graus) / dtt
    e.ultimoX = ev.clientX; e.ultimoT = agora
  }
  function aoSoltar() {
    const e = estado.current
    e.arrastando = false
    e.vel = Math.max(-400, Math.min(400, e.vel))
    vitrine.current?.classList.remove('is-arrastando')
    // o clique que vem logo depois de um arraste é ignorado; depois disso, libera
    window.setTimeout(() => { e.moveu = false }, 0)
  }

  /* ---- clique: levar até o produto ---- */
  function abrir(i: number, botao: HTMLButtonElement) {
    const e = estado.current
    if (e.moveu || e.ocupado) return
    const id = slugProduto(VITRINE[i].alvo)
    // a seção do produto pode estar filtrada: pede para mostrar tudo antes do voo
    window.dispatchEvent(new CustomEvent('fast:mostrar-produto', { detail: id }))
    e.ocupado = true
    // ângulo que deixa o cartão i de frente, pelo caminho mais curto
    const alvo = -i * PASSO
    let para = alvo + Math.round((e.angulo - alvo) / 360) * 360
    if (Math.abs(para - e.angulo) > 180) para += para > e.angulo ? -360 : 360

    girarPara(para, 700, () => {
      botao.classList.add('is-escolhido')
      window.setTimeout(() => {
        voar(botao, document.getElementById(id), () => {
          botao.classList.remove('is-escolhido')
          e.ocupado = false
        })
      }, e.reduz ? 0 : 380)
    })
  }

  return (
    <div className="fa">
      <div className="fa__fundo" aria-hidden="true">
        <span className="fa__grade" />
        <span className="fa__halo" />
      </div>

      {/* laterais (telas largas): as duas metades do losango emolduram o topo */}
      <div className="fa__lados" aria-hidden="true">
        <img className="fa__moldura fa__moldura--esq" src="/img/fast-simbolo-esq.webp" alt="" />
        <img className="fa__moldura fa__moldura--dir" src="/img/fast-simbolo-dir.webp" alt="" />
      </div>
      <div className="fa__in wrap">
        <h1 className="fa__marca">
          <span className="sr-only">{t('Fast Atacado')}</span>
          <span className="fa__simbolo" aria-hidden="true">
            <img className="fa__metade fa__metade--esq" src="/img/fast-simbolo-esq.webp" alt="" width={244} height={240} />
            <img className="fa__metade fa__metade--dir" src="/img/fast-simbolo-dir.webp" alt="" width={244} height={240} />
            <span className="fa__brilho" />
          </span>
          <span className="fa__palavras" aria-hidden="true">
            <img className="fa__fast" src="/img/fast-palavra.webp" alt="" width={645} height={138} />
            {/* ATACADO ajustado à largura exata do FAST, inclinado como a logo */}
            <svg className="fa__atacado" viewBox="0 0 645 96">
              <text x="16" y="88" textLength="625" lengthAdjust="spacingAndGlyphs" transform="skewX(-10)">{t('ATACADO')}</text>
            </svg>
          </span>
        </h1>

        <p className="fa__lead">
          {t('Placas de drywall Placo, perfis Max Steel para drywall e steel frame e acabamento em volume, direto dos nossos Centros de Distribuição.')}
        </p>
        <div className="fa__ctas">
          <a className="fa__cta" href={wa('Olá! Vim pela página de atacado e quero uma cotação.')} target="_blank" rel="noopener">
            <span className="fa__cta-ic"><IconeWhatsApp /></span>
            <span className="fa__cta-txt">{t('Cotar no atacado')}</span>
          </a>
          <a className="fa__cta fa__cta--2" href="#produtos">
            <span className="fa__cta-txt">{t('Ver produtos')}</span>
            <span className="fa__cta-ic"><Seta /></span>
          </a>
        </div>
      </div>

      <div
        ref={vitrine}
        className="fa__vitrine"
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        onMouseEnter={() => { estado.current.sobre = true }}
        onMouseLeave={() => { estado.current.sobre = false; aoSoltar() }}
      >
        <div ref={anel} className="fa__anel" style={{ transform: `rotateX(${INCLINACAO}deg) rotateY(0deg)` }}>
          {VITRINE.map((p, i) => (
            <button
              type="button"
              className="fa__card"
              key={p.img}
              style={{ '--i': i } as CSSProperties}
              aria-label={t('Ver {produto} no catálogo').replace('{produto}', t(p.nome))}
              onClick={(ev) => abrir(i, ev.currentTarget)}
            >
              <span className="fa__card-in">
                <span className="fa__face">
                  <span className="fa__foto"><img src={p.img} alt="" draggable={false} /></span>
                  <span className="fa__nome">{t(p.nome)}</span>
                </span>
                <span className="fa__face fa__face--verso" aria-hidden="true">
                  <img src="/img/fast-simbolo.webp" alt="" draggable={false} />
                </span>
              </span>
            </button>
          ))}
        </div>
        <span className="fa__chao" aria-hidden="true" />
      </div>

      {/* celular e telas médias: as marcas entram numa faixa embaixo do anel */}
      <div className="fa__faixa">
        <span className="fa__logos-tit"><b>{t('Marcas')}</b> {t('parceiras')}</span>
        <div className="fa__faixa-janela">
          <div className="fa__faixa-trilho">
            {PARCEIRAS.map((p) => <LogoMarca key={p.nome} p={p} />)}
            {PARCEIRAS.map((p) => <LogoMarca key={p.nome + '-2'} p={p} copia />)}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Voo do cartão até o produto no catálogo: um clone parte da posição do cartão
 * na vitrine e pousa sobre a foto do produto, enquanto a página rola até ele.
 */
function voar(origem: HTMLElement, destino: HTMLElement | null, fim: () => void) {
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!destino) {
    document.getElementById('placo')?.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' })
    fim()
    return
  }
  const hdr = document.getElementById('hdr')?.getBoundingClientRect().height ?? 64
  const yFinal = Math.max(0, destino.getBoundingClientRect().top + window.scrollY - hdr - 24)

  const destacar = () => {
    destino.classList.remove('is-destaque')
    void destino.offsetWidth
    destino.classList.add('is-destaque')
    window.setTimeout(() => destino.classList.remove('is-destaque'), 2400)
    destino.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true })
  }

  if (reduz) {
    window.scrollTo(0, yFinal)
    destacar(); fim()
    return
  }

  const face = origem.querySelector<HTMLElement>('.fa__face') ?? origem
  const de = face.getBoundingClientRect()
  const fotoDestino = destino.querySelector<HTMLElement>('.dw-card__img') ?? destino
  const r = fotoDestino.getBoundingClientRect()
  const para = { left: r.left, top: r.top + window.scrollY - yFinal, width: r.width, height: r.height }

  const img = origem.querySelector('img')
  const clone = document.createElement('div')
  clone.className = 'fa-voo'
  Object.assign(clone.style, { left: `${para.left}px`, top: `${para.top}px`, width: `${para.width}px`, height: `${para.height}px` })
  if (img) { const c = img.cloneNode() as HTMLImageElement; clone.appendChild(c) }
  document.body.appendChild(clone)

  const sx = de.width / para.width, sy = de.height / para.height
  const dx = de.left - para.left, dy = de.top - para.top
  const DUR = 1100
  clone.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 1, offset: 0 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 40}px) scale(${(sx + 1) / 2 * 1.15}, ${(sy + 1) / 2 * 1.15}) rotate(-4deg)`, opacity: 1, offset: 0.45 },
      { transform: 'none', opacity: 1, offset: 0.9 },
      { transform: 'none', opacity: 0, offset: 1 },
    ],
    { duration: DUR, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' },
  )

  // rolagem sincronizada com o voo
  const y0 = window.scrollY, t0 = performance.now()
  const html = document.documentElement
  const antes = html.style.scrollBehavior
  html.style.scrollBehavior = 'auto'
  const rolar = (agora: number) => {
    const t = Math.min(1, (agora - t0) / (DUR * 0.9))
    const k = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    window.scrollTo(0, y0 + (yFinal - y0) * k)
    if (t < 1) requestAnimationFrame(rolar)
  }
  requestAnimationFrame(rolar)

  window.setTimeout(destacar, DUR * 0.85)
  window.setTimeout(() => { clone.remove(); html.style.scrollBehavior = antes; fim() }, DUR + 50)
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

