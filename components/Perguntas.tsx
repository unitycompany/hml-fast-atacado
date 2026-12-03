'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useIdioma } from '@/i18n/contexto'

/**
 * Perguntas frequentes.
 * Desktop: acordeão comum. Começa tudo fechado e NADA reage à rolagem:
 * a página rola livre. A pessoa clica para abrir; abrir uma fecha a outra.
 * Se a que fecha estava acima, a rolagem desconta a altura dela no mesmo
 * quadro (só no clique, nunca durante a rolagem), e a pergunta clicada fica parada.
 * Celular (≤699px): carrossel com uma pergunta por vez, resposta aberta.
 */
export default function Perguntas({ itens }: { itens: { p: string; r: string }[] }) {
  const { t, wa } = useIdioma()
  const lista = useRef<HTMLDivElement>(null)
  const [aberta, setAberta] = useState(-1)
  const compensar = useRef(0)
  const [atual, setAtual] = useState(0)

  function alternar(i: number) {
    const el = lista.current
    if (i === aberta) { setAberta(-1); return }
    if (el && aberta >= 0 && aberta < i && !window.matchMedia('(max-width: 699px)').matches) {
      compensar.current = el.children[aberta]?.querySelector<HTMLElement>('.fq__resp')?.offsetHeight ?? 0
    }
    setAberta(i)
  }
  useLayoutEffect(() => {
    if (compensar.current) { window.scrollBy({ top: -compensar.current, behavior: 'instant' as ScrollBehavior }); compensar.current = 0 }
  }, [aberta])

  // carrossel (celular): contador acompanha o deslize
  const fim = useRef(0)
  function aoDeslizar() {
    window.clearTimeout(fim.current)
    fim.current = window.setTimeout(() => {
      const l = lista.current
      if (!l || l.scrollWidth <= l.clientWidth + 4) return
      const d = (l.children[1] as HTMLElement).offsetLeft - (l.children[0] as HTMLElement).offsetLeft
      setAtual(Math.min(itens.length - 1, Math.max(0, Math.round(l.scrollLeft / d))))
    }, 100)
  }
  function irPara(i: number) {
    const l = lista.current
    const alvo = l?.children[i] as HTMLElement | undefined
    if (!l || !alvo) return
    l.scrollTo({ left: alvo.offsetLeft - (l.children[0] as HTMLElement).offsetLeft })
    setAtual(i)
  }

  return (
    <div className="fq">
      <div className="fq__lado">
        <span className="eyebrow">{t('Dúvidas comuns')}</span>
        <h3>{t('Perguntas frequentes sobre')} <em>drywall</em> {t('e')} <em>steel frame</em>.</h3>
        <p>{t('Não achou a sua dúvida? O time técnico do atacado responde pelo WhatsApp.')}</p>
        <a className="btn fq__cta" href={wa('Olá! Tenho uma dúvida técnica sobre drywall / steel frame.')} target="_blank" rel="noopener">
          {t('Tirar uma dúvida')}
        </a>
      </div>

      <div className="fq__dir">
        <div className="fq__lista" ref={lista} onScroll={aoDeslizar}>
          {itens.map(({ p, r }, i) => {
            const on = i === aberta
            return (
              <div key={p} className={`fq__item${on ? ' is-on' : ''}`}>
                <h4>
                  <button type="button" id={`fq-p${i}`} aria-expanded={on} aria-controls={`fq-r${i}`} onClick={() => alternar(i)}>
                    <span>{p}</span>
                    <i aria-hidden="true" />
                  </button>
                </h4>
                <div className="fq__resp" id={`fq-r${i}`} role="region" aria-labelledby={`fq-p${i}`}>
                  <div><p>{r}</p></div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="sb-nav fq__nav">
          <span className="sb-nav__conta" aria-live="polite">
            {String(atual + 1).padStart(2, '0')} <i>/ {String(itens.length).padStart(2, '0')}</i>
          </span>
          <span className="sb-nav__setas">
            <button type="button" aria-label={t('Pergunta anterior')} disabled={atual === 0} onClick={() => irPara(atual - 1)}><Seta /></button>
            <button type="button" aria-label={t('Próxima pergunta')} disabled={atual === itens.length - 1} onClick={() => irPara(atual + 1)}><Seta /></button>
          </span>
        </div>
      </div>
    </div>
  )
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
