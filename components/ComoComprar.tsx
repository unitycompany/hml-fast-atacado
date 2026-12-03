'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { CDS, PROCESSO } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'

/**
 * Como comprar: linha do tempo com scroll, no mesmo padrão da página
 * "Sobre" do site institucional — linha central que vai sendo preenchida
 * conforme a rolagem, pontos que acendem e cartões alternando de lado, que
 * entram subindo com um leve giro. No celular vira carrossel (um passo por
 * vez), com indicador de passos no topo e setas embaixo.
 * Cada passo tem uma ilustração (no lugar da foto do institucional).
 */
export default function ComoComprar() {
  const { t, wa } = useIdioma()
  const raiz = useRef<HTMLOListElement>(null)
  const [atual, setAtual] = useState(0)
  const total = PROCESSO.length

  // celular: carrossel horizontal — descobre o passo à vista pela rolagem
  function aoRolar() {
    const el = raiz.current
    if (!el || el.scrollWidth <= el.clientWidth) return
    const its = el.querySelectorAll<HTMLElement>('.tl__item')
    const passo = its.length > 1 ? its[1].offsetLeft - its[0].offsetLeft : el.clientWidth
    setAtual(Math.max(0, Math.min(total - 1, Math.round(el.scrollLeft / passo))))
  }
  function irPara(i: number) {
    const el = raiz.current
    const its = el?.querySelectorAll<HTMLElement>('.tl__item')
    if (el && its?.[i]) el.scrollTo({ left: its[i].offsetLeft - its[0].offsetLeft, behavior: 'smooth' })
  }

  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const itens = Array.from(el.querySelectorAll<HTMLElement>('.tl__item'))
    let pedido = 0
    const atualizar = () => {
      pedido = 0
      const r = el.getBoundingClientRect()
      const alvo = window.innerHeight * 0.6 // linha de leitura: 60% da tela
      // a linha termina no último ponto (como no institucional)
      const fim = itens[itens.length - 1]?.offsetTop ?? r.height
      el.style.setProperty('--fim', `${fim + 7}px`)
      const p = Math.max(0, Math.min(1, (alvo - r.top) / (fim || 1)))
      el.style.setProperty('--prog', p.toFixed(4))
      for (const it of itens) {
        const top = it.getBoundingClientRect().top
        it.classList.toggle('is-on', top < alvo)
        if (top < window.innerHeight * 0.92) it.classList.add('is-visto')
      }
    }
    const agendar = () => { if (!pedido) pedido = requestAnimationFrame(atualizar) }
    atualizar()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      cancelAnimationFrame(pedido)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [])

  const ilustras: ReactNode[] = [<Conversa key="a" />, <Cotacao key="b" />, <Pedido key="c" />, <Retirada key="d" />]

  return (
    <section className="section cc" id="como-comprar">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">{t('Como comprar no atacado')}</span>
            <h2 className="h2">{t('Do orçamento à obra em quatro passos')}</h2>
          </div>
          <p className="lead">{t('Um time dedicado ao atacado acompanha o seu pedido do primeiro contato até o material sair do CD.')}</p>
        </div>

        {/* indicador de passos (só no celular) */}
        <div className="tl-passos" style={{ '--a': atual / (total - 1) } as CSSProperties} aria-hidden="true">
          {PROCESSO.map((p, i) => (
            <button type="button" tabIndex={-1} key={p.titulo} className={i <= atual ? 'is-on' : ''} onClick={() => irPara(i)}>
              {String(i + 1).padStart(2, '0')}
            </button>
          ))}
        </div>

        <ol className="tl" ref={raiz} onScroll={aoRolar}>
          <li className="tl__prog" role="presentation" aria-hidden="true" />
          {PROCESSO.map((p, i) => (
            <li className={`tl__item ${i % 2 ? 'is-dir' : 'is-esq'}`} key={p.titulo}>
              <span className="tl__ponto" aria-hidden="true" />
              <article className="tl__card">
                <figure className="tl__ilustra" aria-hidden="true">{ilustras[i]}</figure>
                <small>{t('Passo')} {String(i + 1).padStart(2, '0')}</small>
                <h3>{t(p.titulo)}</h3>
                <p>{t(p.texto)}</p>
              </article>
            </li>
          ))}
        </ol>

        <div className="tl-nav">
          <span className="tl-nav__conta" aria-live="polite">{t('Passo {n} de {total}').replace('{n}', String(atual + 1)).replace('{total}', String(total))}</span>
          <span className="tl-nav__setas">
            <button type="button" aria-label={t('Passo anterior')} disabled={atual === 0} onClick={() => irPara(atual - 1)}>
              <Seta />
            </button>
            <button type="button" aria-label={t('Próximo passo')} disabled={atual === total - 1} onClick={() => irPara(atual + 1)}>
              <Seta />
            </button>
          </span>
        </div>

        <div className="cc__fim">
          <p>{t('Comece agora: envie sua lista e receba a cotação do atacado.')}</p>
          <a className="btn btn--light" href={wa('Olá! Quero cotar no atacado. Segue minha lista de materiais:')} target="_blank" rel="noopener">
            {t('Enviar minha lista')}
          </a>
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

/* ---- ilustrações (só visuais; os textos de verdade estão no cartão) ---- */

function Conversa() {
  const { t } = useIdioma()
  return (
    <div className="il il--chat">
      <div className="il__topo">
        <span className="il__av"><img src="/icon-fast.svg" alt="" width={18} height={18} /></span>
        <span><b>{t('Atacado Fast')}</b><small>{t('Online')}</small></span>
      </div>
      <div className="il__msg il__msg--eu">
        {t('Olá! Segue a lista da obra:')}
        <ul><li>{t('Placa ST 12,5 mm')}</li><li>{t('Montante e guia 70 mm')}</li><li>{t('Massa Placomix e fita')}</li></ul>
      </div>
      <div className="il__msg il__msg--fast">{t('Recebido! Já estamos montando a sua cotação.')}</div>
    </div>
  )
}

function Cotacao() {
  const { t } = useIdioma()
  return (
    <div className="il il--doc">
      <div className="il__cab"><b>{t('Cotação de atacado')}</b><span>{t('Proposta')}</span></div>
      {['Placa ST 12,5 mm', 'Montante 70 mm', 'Guia 70 mm', 'Massa Placomix 25 kg'].map((x) => (
        <div className="il__linha" key={x}><span>{t(x)}</span><i /></div>
      ))}
      <div className="il__rodape">{t('Condição para o seu volume')}</div>
    </div>
  )
}

function Pedido() {
  const { t } = useIdioma()
  return (
    <div className="il il--check">
      <div className="il__cab"><b>{t('Pedido')}</b><span className="il__ok">{t('Aprovado')}</span></div>
      {['Itens e quantidades', 'Forma de pagamento', 'Cronograma de fornecimento'].map((x) => (
        <div className="il__item" key={x}><span className="il__v" />{t(x)}</div>
      ))}
    </div>
  )
}

function Retirada() {
  const { t } = useIdioma()
  return (
    <div className="il il--cds">
      <div className="il__cab"><b>{t('Centros de Distribuição')}</b></div>
      {CDS.map((c, i) => (
        <div className={`il__cd ${i === 0 ? 'is-perto' : ''}`} key={c.cidade}>
          <span className="il__pin" />
          <span>{c.cidade}<small>{c.uf}</small></span>
          {i === 0 && <em>{t('Mais próximo')}</em>}
        </div>
      ))}
    </div>
  )
}
