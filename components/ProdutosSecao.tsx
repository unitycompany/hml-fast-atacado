'use client'

import { useEffect, useRef, useState } from 'react'
import {
  COMPLEMENTOS,
  PERFIS_MAXSTEEL,
  PLACO_GRUPOS,
  VERTEX_ACESSORIOS,
  slugProduto,
  type Produto,
} from '@/content/catalogo'
import { CardPlaca } from './PlacoSecao'
import { Cartao } from './Grade3D'
import { useIdioma } from '@/i18n/contexto'

/**
 * Seção única de produtos: todo o catálogo do atacado num lugar só, com
 * filtro por categoria e o mesmo cartão 3D (grade no desktop, carrossel no
 * celular). Os cartões filtrados ficam só ocultos (atributo hidden), então os
 * ids continuam na página.
 *
 * - Links internos #placo, #perfis, #vertex, #complementos e #isolamento
 *   (menu, atalhos, logos da hero) abrem a seção já no filtro certo.
 * - A vitrine do topo ("fast:mostrar-produto") troca para a categoria do
 *   produto e, no celular, já deixa o cartão à vista antes do voo.
 */
type Categoria = { id: string; ancora: string; rotulo: string; apoio: string; produtos: Produto[] }

const CATEGORIAS: Categoria[] = [
  {
    id: 'placas', ancora: '#placo', rotulo: 'Placas Placo',
    apoio: 'Placa de drywall para parede, forro e fachada: todas as linhas Placo (ST, RU, RF, Performa e Glasroc X) nos nossos Centros de Distribuição.',
    produtos: PLACO_GRUPOS.flatMap((g) => g.produtos),
  },
  { id: 'perfis', ancora: '#perfis', rotulo: 'Perfis Max Steel', apoio: PERFIS_MAXSTEEL.apoio, produtos: PERFIS_MAXSTEEL.produtos },
  { id: 'vertex', ancora: '#vertex', rotulo: 'Acabamento Vertex', apoio: VERTEX_ACESSORIOS.apoio, produtos: VERTEX_ACESSORIOS.produtos },
  { id: 'massas', ancora: '#complementos', rotulo: 'Massas e fitas', apoio: COMPLEMENTOS[0].apoio, produtos: COMPLEMENTOS[0].produtos },
  { id: 'isolamento', ancora: '#isolamento', rotulo: 'Isolamento', apoio: COMPLEMENTOS[1].apoio, produtos: COMPLEMENTOS[1].produtos },
]

const TODOS = CATEGORIAS.flatMap((c) => c.produtos.map((p) => ({ p, cat: c.id, placa: c.id === 'placas' })))
const CAT_DO_ID = new Map(TODOS.map((x) => [slugProduto(x.p.nome), x.cat]))
const CAT_DA_ANCORA = new Map(CATEGORIAS.map((c) => [c.ancora, c.id]))

export default function ProdutosSecao() {
  const { t } = useIdioma()
  const [filtro, setFiltro] = useState<string>('placas')
  const [atual, setAtual] = useState(0)
  const trilho = useRef<HTMLDivElement>(null)

  // vitrine do topo: abre a categoria do produto e posiciona o carrossel
  useEffect(() => {
    let t = 0
    const mostrar = (ev: Event) => {
      const id = (ev as CustomEvent<string>).detail
      const cat = id ? CAT_DO_ID.get(id) : undefined
      if (cat) setFiltro((f) => (f === 'todos' ? f : cat))
      window.clearTimeout(t)
      t = window.setTimeout(() => {
        const el = trilho.current
        const alvo = id ? document.getElementById(id) : null
        if (!el || !alvo || !el.contains(alvo)) return
        const primeiro = el.querySelector<HTMLElement>('.pl-card:not([hidden])')
        if (!primeiro || el.scrollWidth <= el.clientWidth) return
        el.scrollTo({ left: alvo.offsetLeft - primeiro.offsetLeft, behavior: 'auto' })
      }, 80)
    }
    window.addEventListener('fast:mostrar-produto', mostrar)
    return () => { window.clearTimeout(t); window.removeEventListener('fast:mostrar-produto', mostrar) }
  }, [])

  // links internos de categoria (#placo, #perfis...) abrem a seção filtrada
  useEffect(() => {
    const abrir = (ancora: string) => {
      const cat = CAT_DA_ANCORA.get(ancora)
      if (!cat) return false
      setFiltro(cat)
      document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return true
    }
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]')
      const href = a?.getAttribute('href')
      if (href && abrir(href)) {
        e.preventDefault()
        history.replaceState(null, '', '#produtos')
      }
    }
    if (location.hash && CAT_DA_ANCORA.has(location.hash)) abrir(location.hash)
    document.addEventListener('click', clique)
    return () => document.removeEventListener('click', clique)
  }, [])

  // ao trocar o filtro, o carrossel volta ao começo
  useEffect(() => {
    trilho.current?.scrollTo({ left: 0 })
    setAtual(0)
  }, [filtro])

  const visiveis = TODOS.filter((x) => filtro === 'todos' || x.cat === filtro)
  const apoio = t(filtro === 'todos'
    ? 'Placas, perfis, acabamento, massas, fitas e isolamento: tudo o que a obra a seco precisa, em volume.'
    : CATEGORIAS.find((c) => c.id === filtro)?.apoio ?? '')

  function cartoes() {
    return Array.from(trilho.current?.querySelectorAll<HTMLElement>('.pl-card:not([hidden])') ?? [])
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
      <div className="pl-filtros pr-filtros" role="group" aria-label={t('Filtrar produtos por categoria')}>
        {CATEGORIAS.map((c) => (
          <button key={c.id} type="button" aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)}>
            {t(c.rotulo)} <span>{c.produtos.length}</span>
          </button>
        ))}
        <button type="button" aria-pressed={filtro === 'todos'} onClick={() => setFiltro('todos')}>
          {t('Todos')} <span>{TODOS.length}</span>
        </button>
      </div>
      <p className="pl-apoio" aria-live="polite">{apoio}</p>

      <div className="pl-grade" ref={trilho} onScroll={aoRolar} aria-label={t('Produtos do atacado')}>
        {TODOS.map((x, i) => {
          const oculto = filtro !== 'todos' && x.cat !== filtro
          return x.placa
            ? <CardPlaca key={x.p.nome} p={x.p} oculto={oculto} i={i} />
            : <Cartao key={x.p.nome} p={x.p} oculto={oculto} i={i} />
        })}
      </div>

      {visiveis.length > 1 && (
        <div className="pl-nav">
          <span className="pl-nav__conta" aria-live="polite">
            {String(atual + 1).padStart(2, '0')} <i>/ {String(visiveis.length).padStart(2, '0')}</i>
          </span>
          <span className="pl-nav__setas">
            <button type="button" aria-label={t('Produto anterior')} disabled={atual === 0} onClick={() => irPara(atual - 1)}>
              <Seta />
            </button>
            <button type="button" aria-label={t('Próximo produto')} disabled={atual === visiveis.length - 1} onClick={() => irPara(atual + 1)}>
              <Seta />
            </button>
          </span>
        </div>
      )}
    </>
  )
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
