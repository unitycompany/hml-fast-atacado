'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { slugProduto, type Produto } from '@/content/catalogo'
import { wa as waLink } from '@/content/whatsapp'
import { useIdioma } from '@/i18n/contexto'
import Modelo3D from './Modelo3D'
import Objeto3D from './Objeto3D'

/**
 * Grade de produtos em 3D — mesmo cartão e mesmo carrossel da seção Placo
 * (classes pl-*), para Perfis, acessórios Vertex e Complementos.
 *
 * Arte de cada cartão:
 * - `perfil` (guia / montante): perfil metálico desenhado em 3D com CSS —
 *   alma + abas (+ enrijecedores e furos no montante), girando devagar.
 * - demais: a foto do produto num palco com perspectiva, balançando em 3D;
 *   com o mouse em cima, ela inclina seguindo o cursor.
 *
 * Desktop: grade. Celular: carrossel com contador e setas. Quando a vitrine
 * do topo manda um produto voar até aqui ("fast:mostrar-produto"), o
 * carrossel já se posiciona no cartão certo.
 */
/** Teste (03/12/2026): todos os produtos com a foto original da loja, em fundo
 *  branco e com o balanço 3D leve, como em Massas e fitas. Para voltar aos
 *  modelos 3D montados (perfis, rolos, placas, objetos), troque para false. */
export const SO_FOTO = false

export default function Grade3D({ produtos, rotulo }: { produtos: Produto[]; rotulo: string }) {
  const { t: tr } = useIdioma()
  const [atual, setAtual] = useState(0)
  const trilho = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let t = 0
    const mostrar = (ev: Event) => {
      const id = (ev as CustomEvent<string>).detail
      window.clearTimeout(t)
      t = window.setTimeout(() => {
        const el = trilho.current
        const alvo = id ? document.getElementById(id) : null
        if (!el || !alvo || !el.contains(alvo) || el.scrollWidth <= el.clientWidth) return
        const primeiro = el.querySelector<HTMLElement>('.pl-card')
        if (primeiro) el.scrollTo({ left: alvo.offsetLeft - primeiro.offsetLeft, behavior: 'auto' })
      }, 80)
    }
    window.addEventListener('fast:mostrar-produto', mostrar)
    return () => { window.clearTimeout(t); window.removeEventListener('fast:mostrar-produto', mostrar) }
  }, [])

  function cartoes() {
    return Array.from(trilho.current?.querySelectorAll<HTMLElement>('.pl-card') ?? [])
  }
  function aoRolar() {
    const el = trilho.current
    const cs = cartoes()
    if (!el || !cs.length) return
    const passo = cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : el.clientWidth
    setAtual(Math.max(0, Math.min(cs.length - 1, Math.round(el.scrollLeft / passo))))
  }
  function irPara(i: number) {
    const el = trilho.current
    const cs = cartoes()
    if (el && cs[i]) el.scrollTo({ left: cs[i].offsetLeft - cs[0].offsetLeft, behavior: 'smooth' })
  }

  return (
    <>
      <div className="pl-grade" ref={trilho} onScroll={aoRolar} aria-label={tr(rotulo)}>
        {produtos.map((p, i) => <Cartao key={p.nome} p={p} i={i} />)}
      </div>
      {produtos.length > 1 && (
        <div className="pl-nav">
          <span className="pl-nav__conta" aria-live="polite">
            {String(atual + 1).padStart(2, '0')} <i>/ {String(produtos.length).padStart(2, '0')}</i>
          </span>
          <span className="pl-nav__setas">
            <button type="button" aria-label={tr('Produto anterior')} disabled={atual === 0} onClick={() => irPara(atual - 1)}>
              <Seta />
            </button>
            <button type="button" aria-label={tr('Próximo produto')} disabled={atual === produtos.length - 1} onClick={() => irPara(atual + 1)}>
              <Seta />
            </button>
          </span>
        </div>
      )}
    </>
  )
}

/** "48, 70 e 90 mm" etc. não têm ficha; quando há `medidas`, vira tabela.
    Rótulos e valores em português; a tradução vem depois do parse. */
function ficha(medidas?: string) {
  if (!medidas) return []
  return medidas.split('•').map((s) => s.trim()).filter(Boolean).map((s) => {
    if (/^cor /i.test(s)) return { rotulo: 'Cor', valor: s.replace(/^cor /i, '') }
    if (/x/.test(s)) return { rotulo: 'Dimensões', valor: s }
    return { rotulo: 'Espessura', valor: s }
  })
}

export function Cartao({ p, i, oculto }: { p: Produto; i: number; oculto?: boolean }) {
  const { t } = useIdioma()
  const nome = t(p.nome)
  // mensagem com marcador: traduz o modelo e o nome, sem traduzir de novo no link
  const pedido = waLink(t('Quero um orçamento de {p}.').replace('{p}', nome))
  const linhas = ficha(p.medidas)
  return (
    <article className="dw-card pl-card" id={slugProduto(p.nome)} hidden={oculto} style={{ "--i": i } as CSSProperties}>
      <a className="dw-card__img g3d" href={pedido} target="_blank" rel="noopener" aria-label={t('Pedir orçamento de {p}').replace('{p}', nome)}>
        {SO_FOTO && p.img ? <Foto3D src={p.img} /> : p.perfil ? <Perfil3D tipo={p.perfil} /> : p.modelo ? <Modelo3D modelo={p.modelo} /> : p.objeto ? <Objeto3D o={p.objeto} /> : p.img ? <Foto3D src={p.img} /> : null}
      </a>
      <div className="pl-card__corpo">
        <span className="g3d-tag">{t(p.tag)}</span>
        <div className="pl-card__titulo">
          <h4>{nome}</h4>
        </div>
        <p className="pl-card__desc">{t(p.descricao)}</p>
        {linhas.length > 0 && (
          <dl className="pl-ficha">
            {linhas.map((l) => (
              <div key={l.rotulo + l.valor}><dt>{t(l.rotulo)}</dt><dd>{l.rotulo === 'Cor' ? t(l.valor) : l.valor}</dd></div>
            ))}
          </dl>
        )}
        <a className="pl-card__cta" href={pedido} target="_blank" rel="noopener">{t('Pedir orçamento')}</a>
      </div>
    </article>
  )
}

/** Perfil metálico em 3D (CSS): guia = U; montante = U com enrijecedores e furos. */
function Perfil3D({ tipo }: { tipo: 'guia' | 'montante' }) {
  return (
    <span className={`pf pf--${tipo}`} aria-hidden="true">
      <span className="pf__sombra" />
      <span className="pf__corpo">
        <span className="pf__f pf__alma" />
        <span className="pf__f pf__aba pf__aba--a" />
        <span className="pf__f pf__aba pf__aba--b" />
        {tipo === 'montante' && (
          <>
            <span className="pf__f pf__lip pf__lip--a" />
            <span className="pf__f pf__lip pf__lip--b" />
          </>
        )}
      </span>
    </span>
  )
}

/** Foto num palco 3D: balança sozinha; com o mouse, inclina seguindo o cursor. */
export function Foto3D({ src }: { src: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  function mover(e: React.PointerEvent) {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * 34).toFixed(1)}deg`)
    el.style.setProperty('--rx', `${(-y * 24).toFixed(1)}deg`)
    el.classList.add('is-mao')
  }
  function sair() {
    const el = ref.current
    if (!el) return
    el.classList.remove('is-mao')
    el.style.removeProperty('--ry')
    el.style.removeProperty('--rx')
  }
  return (
    <span ref={ref} className="f3d" onPointerMove={mover} onPointerLeave={sair} aria-hidden="true">
      <span className="f3d__chao" />
      <span className="f3d__obj">
        <img src={src} alt="" loading="lazy" draggable={false} />
      </span>
    </span>
  )
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
