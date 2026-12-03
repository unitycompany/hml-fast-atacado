'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { PLACO_GRUPOS, slugProduto, type Produto } from '@/content/catalogo'
import { wa as waLink } from '@/content/whatsapp'
import { useIdioma } from '@/i18n/contexto'
import { Foto3D, SO_FOTO } from './Grade3D'

/**
 * Placas Placo: filtro por linha + grade (desktop) / carrossel (celular),
 * cada placa em 3D (CSS: bloco com frente, verso e bordas, girando devagar).
 * Os cartões filtrados ficam só ocultos (atributo hidden), então os ids
 * continuam na página — a vitrine do topo dispara "fast:mostrar-produto" e o
 * filtro volta para "Todas" antes do voo.
 */
export default function PlacoSecao() {
  const { t } = useIdioma()
  const [filtro, setFiltro] = useState<string>('todas')
  const [atual, setAtual] = useState(0)
  const trilho = useRef<HTMLDivElement>(null)

  /* A vitrine do topo avisa qual produto vai receber o voo: volta o filtro
     para "Todas" e, no celular (carrossel), já deixa aquele cartão à vista
     antes do voo começar — assim ele pousa na placa certa. */
  useEffect(() => {
    let t = 0
    const mostrar = (ev: Event) => {
      setFiltro('todas')
      const id = (ev as CustomEvent<string>).detail
      window.clearTimeout(t)
      // espera o filtro voltar para "Todas" (e o carrossel voltar ao início)
      t = window.setTimeout(() => {
        const el = trilho.current
        const alvo = id ? document.getElementById(id) : null
        if (!el || !alvo || !el.contains(alvo)) return
        const primeiro = el.querySelector<HTMLElement>('.pl-card:not([hidden])')
        if (!primeiro || el.scrollWidth <= el.clientWidth) return // desktop: grade, nada a rolar
        el.scrollTo({ left: alvo.offsetLeft - primeiro.offsetLeft, behavior: 'auto' })
      }, 80)
    }
    window.addEventListener('fast:mostrar-produto', mostrar)
    return () => { window.clearTimeout(t); window.removeEventListener('fast:mostrar-produto', mostrar) }
  }, [])

  // ao trocar o filtro, o carrossel volta ao começo
  useEffect(() => {
    trilho.current?.scrollTo({ left: 0 })
    setAtual(0)
  }, [filtro])

  const visiveis = PLACO_GRUPOS.flatMap((g) => g.produtos.map((p) => ({ p, linha: g.titulo })))
    .filter((x) => filtro === 'todas' || x.linha === filtro)
  const total = PLACO_GRUPOS.reduce((n, g) => n + g.produtos.length, 0)

  function cartoes() {
    return Array.from(trilho.current?.querySelectorAll<HTMLElement>('.pl-card:not([hidden])') ?? [])
  }
  function aoRolar() {
    const el = trilho.current
    if (!el) return
    const cs = cartoes()
    if (!cs.length) return
    const passo = cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : el.clientWidth
    setAtual(Math.max(0, Math.min(cs.length - 1, Math.round(el.scrollLeft / passo))))
  }
  function irPara(i: number) {
    const el = trilho.current
    const c = cartoes()[i]
    if (el && c) el.scrollTo({ left: c.offsetLeft - cartoes()[0].offsetLeft, behavior: 'smooth' })
  }

  let i = 0
  return (
    <>
      <div className="pl-filtros" role="group" aria-label={t('Filtrar placas por linha')}>
        <button type="button" aria-pressed={filtro === 'todas'} onClick={() => setFiltro('todas')}>
          {t('Todas')} <span>{total}</span>
        </button>
        {PLACO_GRUPOS.map((g) => (
          <button key={g.titulo} type="button" aria-pressed={filtro === g.titulo} onClick={() => setFiltro(g.titulo)}>
            {t(g.titulo.replace('Placo ', ''))} <span>{g.produtos.length}</span>
          </button>
        ))}
      </div>
      <p className="pl-apoio" aria-live="polite">
        {t(filtro === 'todas' ? 'Da parede comum à fachada: todas as linhas Placo disponíveis nos nossos CDs.' : PLACO_GRUPOS.find((g) => g.titulo === filtro)?.apoio ?? '')}
      </p>

      <div className="pl-grade" ref={trilho} onScroll={aoRolar}>
        {PLACO_GRUPOS.flatMap((g) =>
          g.produtos.map((p) => (
            <CardPlaca key={p.nome} p={p} oculto={filtro !== 'todas' && filtro !== g.titulo} i={i++} />
          )),
        )}
      </div>

      {/* navegação do carrossel (só aparece no celular) */}
      {visiveis.length > 1 && (
        <div className="pl-nav">
          <span className="pl-nav__conta" aria-live="polite">
            {String(atual + 1).padStart(2, '0')} <i>/ {String(visiveis.length).padStart(2, '0')}</i>
          </span>
          <span className="pl-nav__setas">
            <button type="button" aria-label={t('Placa anterior')} disabled={atual === 0} onClick={() => irPara(atual - 1)}>
              <Seta />
            </button>
            <button type="button" aria-label={t('Próxima placa')} disabled={atual === visiveis.length - 1} onClick={() => irPara(atual + 1)}>
              <Seta />
            </button>
          </span>
        </div>
      )}
    </>
  )
}

/** "12,5 · 15 mm  •  1.200 x 2.400 mm  •  cor cinza" → ficha técnica.
    Rótulos e valores em português; a tradução vem depois do parse. */
function ficha(medidas?: string) {
  if (!medidas) return []
  const partes = medidas.split('•').map((s) => s.trim()).filter(Boolean)
  return partes.map((s) => {
    if (/^cor /i.test(s)) return { rotulo: 'Cor', valor: s.replace(/^cor /i, '') }
    if (/x/.test(s)) return { rotulo: 'Dimensões', valor: s }
    return { rotulo: 'Espessura', valor: s }
  })
}

export function CardPlaca({ p, oculto, i }: { p: Produto; oculto: boolean; i: number }) {
  const { t } = useIdioma()
  const nome = t(p.nome)
  // mensagem com marcador: traduz o modelo e o nome, sem traduzir de novo no link
  const pedido = waLink(t('Quero um orçamento de {p}.').replace('{p}', nome))
  const linhas = ficha(p.medidas)
  const pl = p.placa ?? { cor: '#ddd' }
  const estilo = {
    '--cor': pl.cor,
    '--prop': pl.proporcao ?? 0.58,
    '--tex': pl.textura ? `url(${pl.textura})` : 'none',
    '--i': i,
  } as CSSProperties

  return (
    <article className="dw-card pl-card" id={slugProduto(p.nome)} hidden={oculto} style={estilo}>
      {SO_FOTO && p.img ? (
        <a className="dw-card__img g3d" href={pedido} target="_blank" rel="noopener" aria-label={t('Pedir orçamento de {p}').replace('{p}', nome)}>
          <Foto3D src={p.img} />
        </a>
      ) : (
      <a className="dw-card__img pl3d" href={pedido} target="_blank" rel="noopener" aria-label={t('Pedir orçamento de {p}').replace('{p}', nome)}>
        <span className="pl3d__sombra" aria-hidden="true" />
        <span className="pl3d__placa" aria-hidden="true">
          <span className="pl3d__f pl3d__f--frente" />
          <span className="pl3d__f pl3d__f--verso" />
          <span className="pl3d__f pl3d__f--esq" />
          <span className="pl3d__f pl3d__f--dir" />
          <span className="pl3d__f pl3d__f--topo" />
          <span className="pl3d__f pl3d__f--base" />
        </span>
      </a>
      )}
      <div className="pl-card__corpo">
        <div className="pl-card__titulo">
          <h4>{nome}</h4>
          <span className="pl-cor" title={t('Cor da placa')} aria-hidden="true" />
        </div>
        <p className="pl-card__desc">{t(p.descricao)}</p>
        {linhas.length > 0 && (
          <dl className="pl-ficha">
            {linhas.map((l) => (
              <div key={l.rotulo + l.valor}>
                <dt>{t(l.rotulo)}</dt>
                <dd>{l.rotulo === 'Cor' ? t(l.valor) : l.valor}</dd>
              </div>
            ))}
          </dl>
        )}
        <a className="pl-card__cta" href={pedido} target="_blank" rel="noopener">
          {t('Pedir orçamento')}
        </a>
      </div>
    </article>
  )
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
