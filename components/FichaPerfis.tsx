'use client'

import { useEffect, useRef, useState } from 'react'
import { VERTEX_PALETE, VERTEX_TECNICO } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'

/**
 * Ficha técnica dos perfis: uma tabela só, com abas por linha (Normatizado,
 * Premium, Linha Leve). As medidas do mesmo produto com os mesmos valores
 * viram uma linha só ("Guia drywall · 48 · 70 · 90 mm"), e a quantidade por
 * palete entra ao lado de cada medida — antes eram 4 tabelas longas.
 * Os números vêm sem alteração de VERTEX_TECNICO e VERTEX_PALETE.
 */

type Linha = { produto: string; galv: string; esp: string; medidas: { mm: string | null; palete: string | null }[] }

/** "Perfil para forro" (Premium) e "Perfil para forros" são o mesmo item na tabela de palete. */
const chave = (s: string) => s.toLowerCase().replace(/forro\b/, 'forros')
const palete = new Map(VERTEX_PALETE.map(([d, q]) => [chave(d), q]))

function agrupar(linhas: [string, string, string][]): Linha[] {
  const out: Linha[] = []
  for (const [desc, galv, esp] of linhas) {
    const m = desc.match(/^(.*?)\s+(\d+)\s*mm$/)
    const produto = m ? m[1] : desc
    const mm = m ? m[2] : null
    const atual = out.find((l) => l.produto === produto && l.galv === galv && l.esp === esp)
    const item = { mm, palete: palete.get(chave(desc)) ?? null }
    if (atual) atual.medidas.push(item)
    else out.push({ produto, galv, esp, medidas: [item] })
  }
  return out
}

/** Foto do produto. Só guia e montante têm foto própria; os demais mostram a
    seção do perfil desenhada até chegarem as fotos (ver Secao). */
const FOTOS: Record<string, string> = {
  'guia drywall': '/img/guia-drywall.webp',
  'montante drywall': '/img/montante-drywall.webp',
}

const LINHAS = VERTEX_TECNICO.map((l) => ({ titulo: l.titulo, grupos: agrupar(l.linhas), itens: l.linhas.length }))

export default function FichaPerfis() {
  const { t } = useIdioma()
  const [aba, setAba] = useState(0)
  const linha = LINHAS[aba]
  /* Carrossel: os cartões ficam numa trilha que rola para o lado. Quando
     todos cabem (ex.: Premium no desktop), as setas somem. */
  const trilho = useRef<HTMLUListElement>(null)
  const [atual, setAtual] = useState(0)
  const [sobra, setSobra] = useState(false)
  const [porTela, setPorTela] = useState(1)

  useEffect(() => {
    const el = trilho.current
    if (!el) return
    el.scrollTo({ left: 0 })
    setAtual(0)
    const medir = () => {
      const c = el.querySelector<HTMLElement>('.ficha__card')
      setSobra(el.scrollWidth > el.clientWidth + 2)
      if (c) setPorTela(Math.max(1, Math.round(el.clientWidth / (c.offsetWidth + 14))))
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [aba])

  function passoPx() {
    const el = trilho.current
    const cs = el?.querySelectorAll<HTMLElement>('.ficha__card')
    return cs && cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : el?.clientWidth ?? 0
  }
  function aoRolar() {
    const el = trilho.current
    if (!el) return
    setAtual(Math.round(el.scrollLeft / Math.max(1, passoPx())))
  }
  function ir(dir: 1 | -1) {
    trilho.current?.scrollBy({ left: dir * passoPx(), behavior: 'smooth' })
  }
  const ultimo = Math.max(0, linha.grupos.length - porTela)

  return (
    <div className="ficha">
      <div className="ficha__topo">
        <div className="ficha__abas" role="tablist" aria-label={t('Linha dos perfis')}>
          {LINHAS.map((l, i) => (
            <button
              key={l.titulo}
              type="button"
              role="tab"
              id={`ficha-aba-${i}`}
              aria-selected={i === aba}
              aria-controls="ficha-painel"
              onClick={() => setAba(i)}
            >
              {t(l.titulo)}
              <span>{l.itens}</span>
            </button>
          ))}
        </div>
        <p className="ficha__nota">
          <b>Z275</b> {t('e')} <b>Z120</b> {t('= massa de zinco em g/m². Quanto maior, mais proteção contra corrosão.')}
        </p>
      </div>

      <ul className="ficha__lista" ref={trilho} onScroll={aoRolar} id="ficha-painel" role="tabpanel" aria-labelledby={`ficha-aba-${aba}`} key={linha.titulo}>
        {linha.grupos.map((g, i) => (
          <li className="ficha__card" key={g.produto + g.galv + g.esp} style={{ ['--i' as string]: i }}>
            <div className="ficha__img">
              {FOTOS[g.produto.toLowerCase()] ? (
                <img src={FOTOS[g.produto.toLowerCase()]} alt={t(g.produto)} width={1000} height={625} loading="lazy" />
              ) : (
                <Secao produto={g.produto} />
              )}
            </div>
            <div className="ficha__cab">
              <strong>{t(g.produto)}</strong>
            </div>
            <div className="ficha__stats">
              <div>
                <span>{t('Espessura')}</span>
                <b>{g.esp}</b>
              </div>
              <div>
                <span>{t('Galvanização')}</span>
                <em className={g.galv === 'Z275' ? 'ficha__galv ficha__galv--forte' : 'ficha__galv'}>{g.galv}</em>
              </div>
            </div>
            <table className="ficha__tab">
              <tbody>
                <tr>
                  <th scope="row">{t('Medida')}</th>
                  {g.medidas.map((m, k) => <td key={k}>{m.mm ? `${m.mm} mm` : t('Padrão')}</td>)}
                </tr>
                <tr>
                  <th scope="row">{t('Por palete')}</th>
                  {g.medidas.map((m, k) => <td key={k}>{m.palete ? Number(m.palete).toLocaleString('pt-BR') : '—'}</td>)}
                </tr>
              </tbody>
            </table>
          </li>
        ))}
      </ul>

      {sobra && (
        <div className="ficha__nav">
          <span className="ficha__conta" aria-live="polite">
            {String(Math.min(atual + porTela, linha.grupos.length)).padStart(2, '0')} <i>/ {String(linha.grupos.length).padStart(2, '0')}</i>
          </span>
          <span className="ficha__setas">
            <button type="button" aria-label={t('Anterior')} disabled={atual <= 0} onClick={() => ir(-1)}><Seta /></button>
            <button type="button" aria-label={t('Próximo')} disabled={atual >= ultimo} onClick={() => ir(1)}><Seta /></button>
          </span>
        </div>
      )}
    </div>
  )
}

/** Seção transversal do perfil, para os itens sem foto. */
function Secao({ produto }: { produto: string }) {
  const p = produto.toLowerCase()
  const d = p.includes('forro') && p.startsWith('perfil')
    ? 'M14 50h18V22h36v28h18' // perfil F530: chapéu (ômega)
    : p.startsWith('cantoneira')
      ? 'M34 14v40h36' // cantoneira: L
      : 'M22 18h30v32h26v-14' // tabica: degrau
  return (
    <svg className="ficha__secao" viewBox="0 0 100 68" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
