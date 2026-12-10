'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { CDS } from '@/content/catalogo'
import { useConteudo } from './ConteudoCms'
import { useIdioma } from '@/i18n/contexto'
import { Deposito, Pessoas, Seta } from './icones'

/**
 * Sobre a Fast em grade de destaques com fotos reais do site institucional
 * (fachada, loja, fábrica e convenção da rede — /others/ do institucional).
 * Números contam ao entrar na tela; blocos entram em sequência.
 * No celular a grade vira carrossel (um destaque por vez, setas e contador);
 * os dois números ficam juntos num mesmo slide.
 *
 * Fatos usados: pioneira na construção a seco; +45 unidades em 16 estados e
 * fábrica própria de perfis (Max Steel, aço nacional, 100% normatizados) —
 * textos da página /sobre do institucional; +820 clientes, 4 CDs e o volume
 * mensal de placas (m²) e perfis vendidos em 2026 — dados do cliente.
 */
const UF: Record<string, string> = { 'São Paulo': 'SP', Bahia: 'BA', 'Santa Catarina': 'SC', 'Rio de Janeiro': 'RJ' }

export default function SobreFast() {
  const { t, orc } = useIdioma()
  const c = useConteudo().sobre
  const raiz = useRef<HTMLElement>(null)
  const trilho = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState(0)
  const [total, setTotal] = useState(5)

  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const contar = (n: HTMLElement) => {
      const fim = Number(n.dataset.fim)
      const pre = n.dataset.pre ?? ''
      if (parado || !fim) { n.textContent = pre + fim; return }
      const t0 = performance.now(), dur = 1400
      const passo = (t: number) => {
        const k = Math.min(1, (t - t0) / dur)
        n.textContent = pre + Math.round(fim * (1 - Math.pow(1 - k, 3)))
        if (k < 1) requestAnimationFrame(passo)
      }
      requestAnimationFrame(passo)
    }
    const io = new IntersectionObserver((ents) => {
      for (const e of ents) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-visto')
        e.target.querySelectorAll<HTMLElement>('[data-fim]').forEach(contar)
        io.unobserve(e.target)
      }
    }, { threshold: 0.2 })
    el.querySelectorAll('.sb-bloco').forEach((b) => io.observe(b))
    setTotal(slides().length)
    return () => io.disconnect()
  }, [])

  /* ---- carrossel (celular) ---- */
  function slides() {
    return Array.from(trilho.current?.querySelectorAll<HTMLElement>(':scope > .sb-slide') ?? [])
  }
  function aoRolar() {
    const el = trilho.current
    const ss = slides()
    if (!el || ss.length < 2 || el.scrollWidth <= el.clientWidth) return
    const passo = ss[1].offsetLeft - ss[0].offsetLeft
    setAtual(Math.max(0, Math.min(ss.length - 1, Math.round(el.scrollLeft / passo))))
  }
  function irPara(i: number) {
    const el = trilho.current
    const ss = slides()
    if (el && ss[i]) el.scrollTo({ left: ss[i].offsetLeft - ss[0].offsetLeft, behavior: 'smooth' })
  }

  // números que contam ao aparecer: "+820" vira prefixo "+" e fim 820; sem número, só mostra o texto
  const contagem = (texto: string) => {
    const m = texto.match(/^(\D*)(\d+)$/)
    return m ? { 'data-fim': Number(m[2]), 'data-pre': m[1] } : {}
  }
  const st = (i: number) => ({ '--d': `${i * 90}ms` }) as CSSProperties

  return (
    <section className="section sb" id="sobre" ref={raiz}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">{t(c.eyebrow)}</span>
            <h2 className="h2">{t(c.titulo)}</h2>
          </div>
          <p className="lead">{t(c.lead)}</p>
        </div>

        <div className="sb-bento" ref={trilho} onScroll={aoRolar}>
          {/* fachada: apresentação + volume vendido por mês */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--hero" style={st(0)}>
            <img src={c.fachada_foto.url} alt={t(c.fachada_foto.alt)} width={1080} height={979} loading="lazy" />
            <div className="sb-foto__txt">
              <h3>{t(c.fachada_titulo)}</h3>
              {/* volume médio mensal de 2026 (varejo + atacado, dez/2026 parcial):
                  13,8 mi m² de placas e 4,54 mi perfis no ano ÷ 12 meses */}
              <ul className="sb-vol">
                <li><b>{t(c.volume1_numero)}</b><span>{t(c.volume1_texto)}</span></li>
                <li><b>{t(c.volume2_numero)}</b><span>{t(c.volume2_texto)}</span></li>
              </ul>
            </div>
          </article>

          {/* números: no celular, os dois ficam no mesmo slide */}
          <div className="sb-slide sb-nums">
            <article className="sb-bloco sb-bloco--num" style={st(1)}>
              <div className="sb-num__topo">
                <span className="sb-num__ic" aria-hidden="true">
                  <Pessoas />
                </span>
                <span className="sb-rot">{t(c.clientes_rotulo)}</span>
              </div>
              <strong className="sb-num" {...contagem(c.clientes_numero)}>{c.clientes_numero}</strong>
              <p className="sb-num__rot">{t(c.clientes_texto)}</p>
              <p className="sb-num__pe"><i aria-hidden="true" />{t(c.clientes_rodape)}</p>
            </article>

            <article className="sb-bloco sb-bloco--num sb-bloco--escuro" style={st(2)}>
              <div className="sb-num__topo">
                <span className="sb-num__ic" aria-hidden="true">
                  <Deposito />
                </span>
                <span className="sb-rot">{t(c.cds_rotulo)}</span>
              </div>
              <strong className="sb-num" data-fim={CDS.length}>{CDS.length}</strong>
              <p className="sb-num__rot">{t(c.cds_texto)}</p>
              <ul className="sb-cds">
                {CDS.map((c) => (
                  <li key={c.cidade}><span>{c.cidade}</span><b>{UF[c.uf] ?? c.uf}</b></li>
                ))}
              </ul>
            </article>
          </div>

          {/* rede */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--loja" style={st(3)}>
            <img src={c.loja_foto.url} alt={t(c.loja_foto.alt)} width={1360} height={752} loading="lazy" />
            <div className="sb-foto__txt">
              <h3><strong className="sb-num sb-num--claro" {...contagem(c.loja_numero)}>{c.loja_numero}</strong> {t(c.loja_texto)}</h3>
            </div>
          </article>

          {/* fábrica */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--fabrica" style={st(4)}>
            <img src={c.fabrica_foto.url} alt={t(c.fabrica_foto.alt)} width={1400} height={1050} loading="lazy" />
            <div className="sb-foto__txt">
              <span className="sb-logo"><img src="/marcas/max-steel.png" alt="Max Steel" width={896} height={293} loading="lazy" /></span>
              <h3>{t(c.fabrica_titulo)}</h3>
              <p>{t(c.fabrica_texto)}</p>
            </div>
          </article>

          {/* time */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--rede" style={st(5)}>
            <img src={c.time_foto.url} alt={t(c.time_foto.alt)} width={1400} height={1053} loading="lazy" />
            <div className="sb-foto__txt">
              <h3>{t(c.time_titulo)}</h3>
              <p>{t(c.time_texto)}</p>
            </div>
          </article>
        </div>

        {/* navegação do carrossel (só no celular) */}
        <div className="sb-nav">
          <span className="sb-nav__conta" aria-live="polite">
            {String(atual + 1).padStart(2, '0')} <i>/ {String(total).padStart(2, '0')}</i>
          </span>
          <span className="sb-nav__setas">
            <button type="button" aria-label={t('Destaque anterior')} disabled={atual === 0} onClick={() => irPara(atual - 1)}><Seta /></button>
            <button type="button" aria-label={t('Próximo destaque')} disabled={atual === total - 1} onClick={() => irPara(atual + 1)}><Seta /></button>
          </span>
        </div>

        <div className="sb-cta">
          <div>
            <h3>{t(c.cta_titulo)}</h3>
            <p>{t(c.cta_texto)}</p>
          </div>
          <div className="sb-cta__bts">
            <a className="btn" href={orc('Sobre a Fast')}>{t(c.cta_botao)}</a>
            <a className="btn btn--ghost" href="#produtos">{t('Ver produtos')}</a>
          </div>
        </div>

      </div>
    </section>
  )
}

