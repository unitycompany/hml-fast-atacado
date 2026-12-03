'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ALCANCE, CDS, PARCEIRAS } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'

/**
 * Sobre a Fast em grade de destaques com fotos reais do site institucional
 * (fachada, loja, fábrica e convenção da rede — /others/ do institucional).
 * Números contam ao entrar na tela; blocos entram em sequência.
 * No celular a grade vira carrossel (um destaque por vez, setas e contador);
 * os dois números ficam juntos num mesmo slide.
 *
 * Fatos usados: pioneira na construção a seco e maior rede de franquias do
 * setor com certificação ABF; +45 unidades em 16 estados e fábrica própria de
 * perfis (Nova Metálica, aço nacional, 100% normatizados) — textos da página
 * /sobre do institucional; +820 clientes e 4 CDs — dados do cliente.
 */
const UF: Record<string, string> = { 'São Paulo': 'SP', Bahia: 'BA', 'Santa Catarina': 'SC', 'Rio de Janeiro': 'RJ' }

export default function SobreFast() {
  const { t, wa } = useIdioma()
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

  const clientes = Number(ALCANCE.numero.replace(/\D/g, ''))
  const pre = ALCANCE.numero.replace(/\d.*/, '')
  const st = (i: number) => ({ '--d': `${i * 90}ms` }) as CSSProperties

  return (
    <section className="section sb" id="sobre" ref={raiz}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">{t('Sobre a Fast')}</span>
            <h2 className="h2">{t('Quem está por trás do seu fornecimento')}</h2>
          </div>
          <p className="lead">{t('No atacado, sua empresa compra de quem vive a obra seca todos os dias: marca forte, fábrica própria, estoque no país todo e suporte técnico.')}</p>
        </div>

        <div className="sb-bento" ref={trilho} onScroll={aoRolar}>
          {/* fachada: apresentação + selo ABF */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--hero" style={st(0)}>
            <img src="/img/sobre-fachada.webp" alt={t('Fachada de uma loja Fast Sistemas Construtivos')} width={1080} height={979} loading="lazy" />
            <div className="sb-foto__txt">
              <span className="sb-rot">Fast Sistemas Construtivos</span>
              <h3>{t('Pioneira em sistemas construtivos a seco no Brasil.')}</h3>
              <p className="sb-abf">
                {t('Maior rede de franquias do setor, certificada pela ABF')}
                <svg className="sb-abf__ok" viewBox="0 0 24 24" role="img" aria-label={t('Verificado')}>
                  <path fill="#0095f6" d="M12 1.5l2.4 1.7 2.9-.2 1 2.8 2.5 1.5-.6 2.9 1.2 2.7-2 2.1-.3 2.9-2.8.7-1.6 2.5-2.8-.9-2.6 1.3-2.2-1.9-2.9-.1-.7-2.8-2.4-1.7.7-2.8L1.6 12l1.6-2.5-.1-2.9 2.7-1.2 1.2-2.7 2.9.3z" />
                  <path d="M7.8 12.2l2.8 2.8 5.6-5.8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>
          </article>

          {/* números: no celular, os dois ficam no mesmo slide */}
          <div className="sb-slide sb-nums">
            <article className="sb-bloco sb-bloco--num" style={st(1)}>
              <div className="sb-num__topo">
                <span className="sb-num__ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.2a3.5 3.5 0 0 1 0 6.6" />
                  </svg>
                </span>
                <span className="sb-rot">{t('Alcance')}</span>
              </div>
              <strong className="sb-num" data-fim={clientes} data-pre={pre}>{ALCANCE.numero}</strong>
              <p className="sb-num__rot">{t('Clientes atendidos no Brasil')}</p>
              <p className="sb-num__pe"><i aria-hidden="true" />{t('Cotação e atendimento pelo WhatsApp')}</p>
            </article>

            <article className="sb-bloco sb-bloco--num sb-bloco--escuro" style={st(2)}>
              <div className="sb-num__topo">
                <span className="sb-num__ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-5 9 5v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM8 20v-6h8v6M8 14h8" />
                  </svg>
                </span>
                <span className="sb-rot">{t('Logística nacional')}</span>
              </div>
              <strong className="sb-num" data-fim={CDS.length}>{CDS.length}</strong>
              <p className="sb-num__rot">{t('Centros de Distribuição')}</p>
              <ul className="sb-cds">
                {CDS.map((c) => (
                  <li key={c.cidade}><span>{c.cidade}</span><b>{UF[c.uf] ?? c.uf}</b></li>
                ))}
              </ul>
            </article>
          </div>

          {/* rede */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--loja" style={st(3)}>
            <img src="/img/sobre-loja.webp" alt={t('Loja Fast com fachada de drywall, steel frame e ferramentas')} width={1360} height={752} loading="lazy" />
            <div className="sb-foto__txt">
              <span className="sb-rot">{t('De Norte a Sul')}</span>
              <h3><strong className="sb-num sb-num--claro" data-fim={45} data-pre="+">+45</strong> {t('unidades em 16 estados')}</h3>
            </div>
          </article>

          {/* fábrica */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--fabrica" style={st(4)}>
            <img src="/img/sobre-fabrica.webp" alt={t('Linha de perfiladeiras da fábrica de perfis Nova Metálica')} width={1400} height={1050} loading="lazy" />
            <div className="sb-foto__txt">
              <span className="sb-rot">{t('Qualidade de fábrica')}</span>
              <h3>{t('Perfis de fábrica própria')}</h3>
              <p>{t('A Nova Metálica produz os perfis de drywall e steel frame com aço nacional, 100% normatizados.')}</p>
            </div>
          </article>

          {/* time */}
          <article className="sb-slide sb-bloco sb-foto sb-bloco--rede" style={st(5)}>
            <img src="/img/sobre-rede.webp" alt={t('Convenção da rede Fast com franqueados e equipe')} width={1400} height={1053} loading="lazy" />
            <div className="sb-foto__txt">
              <span className="sb-rot">{t('Suporte técnico')}</span>
              <h3>{t('Um time que entende de obra seca')}</h3>
              <p>{t('Orientação para especificar o material certo para cada projeto.')}</p>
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

        {/* marcas */}
        {/* desktop: uma linha só, logos soltos com divisórias finas;
            celular: faixa que desliza sozinha (a 2ª volta é só visual) */}
        <div className="sb-cta">
          <div>
            <h3>{t('Compre direto de quem é referência em construção a seco.')}</h3>
            <p>{t('Mande a lista da obra e receba a cotação do atacado pelo WhatsApp.')}</p>
          </div>
          <div className="sb-cta__bts">
            <a className="btn" href={wa('Olá! Conheci a Fast pela página de atacado e quero uma cotação.')} target="_blank" rel="noopener">{t('Cotar no atacado')}</a>
            <a className="btn btn--ghost" href="#produtos">{t('Ver produtos')}</a>
          </div>
        </div>

        <div className="sb-marcas">
          <p className="sb-marcas__tit"><span>{t('Marcas parceiras')}</span></p>
          <div className="sb-marcas__trilho">
            <ul className="sb-marcas__fila">
              {[0, 1].flatMap((volta) =>
                PARCEIRAS.map((m) => (
                  <li key={`${volta}-${m.nome}`} className={volta ? 'is-copia' : undefined} aria-hidden={volta ? true : undefined} title={m.nome}>
                    <img src={m.logo} alt={volta ? '' : m.nome} width={m.l} height={m.a} loading="lazy" />
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
