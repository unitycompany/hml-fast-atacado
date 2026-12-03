'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import type * as Leaflet from 'leaflet'
import { CDS } from '@/content/catalogo'
import { wa } from '@/content/whatsapp'
import { useIdioma } from '@/i18n/contexto'

/**
 * Centros de Distribuição: mapa com todos os CDs marcados + busca por CEP.
 * A pessoa digita o CEP da obra, a página descobre a cidade (BrasilAPI v2,
 * com ViaCEP de reserva), ordena os CDs pela distância em linha reta, marca
 * a obra no mapa e liga ao CD mais próximo.
 *
 * Desktop: mapa grande com o painel (busca + lista) flutuando à esquerda.
 * Celular: busca, mapa e os CDs em carrossel (deslizar troca o CD no mapa).
 *
 * O CEP sai só do navegador do visitante para a API pública de CEP; nada é
 * guardado. Mapa: Leaflet + base OpenStreetMap (sem chave; para tráfego alto,
 * trocar por um provedor com chave, ex.: MapTiler).
 */

type Cd = (typeof CDS)[number]
type Origem = { cidade: string; uf: string; lat: number; lng: number; exata: boolean; cep: string }

// capitais (lat, lng): referência quando o CEP não traz coordenadas
const CAPITAL: Record<string, [number, number]> = {
  AC: [-9.97, -67.81], AL: [-9.65, -35.73], AP: [0.03, -51.07], AM: [-3.12, -60.02], BA: [-12.97, -38.5],
  CE: [-3.73, -38.52], DF: [-15.79, -47.88], ES: [-20.32, -40.34], GO: [-16.68, -49.25], MA: [-2.53, -44.3],
  MT: [-15.6, -56.1], MS: [-20.44, -54.65], MG: [-19.92, -43.94], PA: [-1.46, -48.49], PB: [-7.12, -34.86],
  PR: [-25.43, -49.27], PE: [-8.05, -34.88], PI: [-5.09, -42.8], RJ: [-22.91, -43.17], RN: [-5.79, -35.21],
  RS: [-30.03, -51.23], RO: [-8.76, -63.9], RR: [2.82, -60.67], SC: [-27.6, -48.55], SP: [-23.55, -46.63],
  SE: [-10.91, -37.07], TO: [-10.18, -48.33],
}

function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, r = Math.PI / 180
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

async function buscarCep(cep: string): Promise<Origem> {
  try {
    const r = await fetch(`https://brasilapi.com.br/api/cep/v2/${cep}`)
    if (r.ok) {
      const d = await r.json()
      const c = d?.location?.coordinates
      const lat = Number(c?.latitude), lng = Number(c?.longitude)
      if (d?.state) {
        const ok = Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0
        const cap = CAPITAL[d.state] ?? CAPITAL.SP
        return { cidade: d.city, uf: d.state, lat: ok ? lat : cap[0], lng: ok ? lng : cap[1], exata: ok, cep }
      }
    }
  } catch { /* tenta a reserva */ }
  const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
  const d = await r.json()
  if (!r.ok || d?.erro || !d?.uf) throw new Error('cep')
  const cap = CAPITAL[d.uf] ?? CAPITAL.SP
  return { cidade: d.localidade, uf: d.uf, lat: cap[0], lng: cap[1], exata: false, cep }
}

const fmtCep = (v: string) => v.replace(/\D/g, '').slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2')
const fmtKm = (n: number, t: (s: string) => string) => (n < 15 ? t('Na sua região') : `≈ ${Math.round(n / 5) * 5} km`)
const destino = (cd: Cd) => (cd.exato ? `${cd.lat},${cd.lng}` : `${cd.municipio}, ${cd.sigla}`)

// Brasil inteiro (sudoeste, nordeste)
const BRASIL: [[number, number], [number, number]] = [[-33.8, -74], [5.3, -34.8]]

const pinHtml = (cd: Cd) =>
  `<span class="cdx-pin"><span class="cdx-pin__bola"><img src="/icon-fast.svg" alt="" width="24" height="24"></span>` +
  `<em><b>${cd.sigla}</b>${cd.cidade}</em></span>`

export default function CentrosDistribuicao() {
  const { t } = useIdioma()
  // o mapa é montado uma vez só; os efeitos do mapa leem o `t` atual por ref
  const tRef = useRef(t)
  tRef.current = t
  const [cep, setCep] = useState('')
  const [estado, setEstado] = useState<'livre' | 'buscando' | 'erro'>('livre')
  const [origem, setOrigem] = useState<Origem | null>(null)
  const [sel, setSel] = useState<string | null>(null)

  const mapaEl = useRef<HTMLDivElement>(null)
  const trilho = useRef<HTMLUListElement>(null)
  const mapa = useRef<{
    L: typeof Leaflet
    map: Leaflet.Map
    pinos: Map<string, Leaflet.Marker>
    obra: Leaflet.LayerGroup
  } | null>(null)
  const [pronto, setPronto] = useState(false)
  const rolandoPorCodigo = useRef(false)

  const lista = useMemo(() => {
    const l = CDS.map((cd) => ({ cd, dist: origem ? km(origem, cd) : null }))
    return origem ? l.sort((a, b) => (a.dist ?? 0) - (b.dist ?? 0)) : l
  }, [origem])

  const atual = CDS.find((c) => c.cidade === sel) ?? null
  const idx = Math.max(0, lista.findIndex((x) => x.cd.cidade === sel))

  /* ---------- mapa: monta uma vez ---------- */
  useEffect(() => {
    let vivo = true
    let map: Leaflet.Map | undefined
    import('leaflet').then((mod) => {
      const L = (mod as unknown as { default?: typeof Leaflet }).default ?? (mod as unknown as typeof Leaflet)
      const t = tRef.current
      if (!vivo || !mapaEl.current) return
      const toque = window.matchMedia('(pointer: coarse)').matches
      map = L.map(mapaEl.current, {
        zoomControl: false, scrollWheelZoom: false, dragging: !toque, attributionControl: true,
        zoomSnap: 0.25, zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false,
      })
      const largo = window.matchMedia('(min-width: 960px)').matches
      map.fitBounds(BRASIL, { paddingTopLeft: [largo ? 450 : 12, 12], paddingBottomRight: [12, 12], animate: false })
      L.control.zoom({ position: 'topright', zoomInTitle: t('Aproximar'), zoomOutTitle: t('Afastar') }).addTo(map)
      map.attributionControl.setPrefix(false)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map)

      const pinos = new Map<string, Leaflet.Marker>()
      CDS.forEach((cd) => {
        const m = L.marker([cd.lat, cd.lng], {
          icon: L.divIcon({ className: 'cdx-pin-wrap', html: pinHtml(cd), iconSize: [46, 56], iconAnchor: [23, 56] }),
          title: `${t('Centro de Distribuição')} ${cd.cidade}`, keyboard: true, riseOnHover: true,
        }).addTo(map!)
        m.on('click', () => setSel(cd.cidade))
        pinos.set(cd.cidade, m)
      })
      const obra = L.layerGroup().addTo(map)
      mapa.current = { L, map, pinos, obra }
      setPronto(true)
    })
    return () => { vivo = false; map?.remove(); mapa.current = null }
  }, [])

  /* ---------- mapa: destaca o centro escolhido, marca a obra e enquadra na hora (sem animação) ---------- */
  useEffect(() => {
    const m = mapa.current
    if (!m || !pronto) return
    const { L, map, pinos, obra } = m
    const largo = window.matchMedia('(min-width: 960px)').matches
    const pad = { paddingTopLeft: [largo ? 460 : 40, 70] as [number, number], paddingBottomRight: [50, 60] as [number, number], animate: false }

    pinos.forEach((mk, cidade) => {
      mk.getElement()?.classList.toggle('is-sel', cidade === sel)
      mk.setZIndexOffset(cidade === sel ? 1000 : 0)
    })

    obra.clearLayers()
    if (origem) {
      const alvo = atual ?? lista[0].cd
      L.polyline([[origem.lat, origem.lng], [alvo.lat, alvo.lng]], {
        color: '#5f6368', weight: 2, opacity: 0.9, dashArray: '4 6', interactive: false,
      }).addTo(obra)
      L.marker([origem.lat, origem.lng], {
        icon: L.divIcon({ className: 'cdx-obra-wrap', html: `<span class="cdx-obra"><i></i><em>${tRef.current('Sua obra')}</em></span>`, iconSize: [16, 16], iconAnchor: [8, 8] }),
        interactive: false, zIndexOffset: 900,
      }).addTo(obra)
      map.fitBounds(L.latLngBounds([[origem.lat, origem.lng], [alvo.lat, alvo.lng]]), { ...pad, maxZoom: 11 })
    } else if (atual) {
      map.fitBounds(L.latLngBounds([[atual.lat, atual.lng], [atual.lat, atual.lng]]), { ...pad, maxZoom: 10 })
    } else {
      map.fitBounds(BRASIL, { ...pad, paddingTopLeft: [largo ? 450 : 12, 12], paddingBottomRight: [12, 12] })
    }
  }, [sel, origem, lista, atual, pronto])

  /* ---------- carrossel (celular): leva o cartão selecionado para a vista ---------- */
  useEffect(() => {
    const t = trilho.current
    if (!t || t.scrollWidth <= t.clientWidth + 4) return
    const li = t.children[idx] as HTMLElement | undefined
    if (!li) return
    const alvo = li.offsetLeft - (t.children[0] as HTMLElement).offsetLeft
    if (Math.abs(t.scrollLeft - alvo) < 4) return
    rolandoPorCodigo.current = true
    t.scrollTo({ left: alvo, behavior: 'auto' })
    window.setTimeout(() => { rolandoPorCodigo.current = false }, 700)
  }, [idx, lista])

  const fimRolagem = useRef<number>(0)
  function aoRolar() {
    window.clearTimeout(fimRolagem.current)
    fimRolagem.current = window.setTimeout(() => {
      const t = trilho.current
      if (!t || rolandoPorCodigo.current) return
      const passo = (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft
      const i = Math.min(lista.length - 1, Math.max(0, Math.round(t.scrollLeft / passo)))
      const c = lista[i].cd.cidade
      if (c !== sel) setSel(c)
    }, 140)
  }

  function irPara(i: number) {
    setSel(lista[Math.min(lista.length - 1, Math.max(0, i))].cd.cidade)
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const n = cep.replace(/\D/g, '')
    if (n.length !== 8) { setEstado('erro'); return }
    setEstado('buscando')
    try {
      const o = await buscarCep(n)
      setOrigem(o)
      setSel(CDS.map((cd) => ({ cd, d: km(o, cd) })).sort((a, b) => a.d - b.d)[0].cd.cidade)
      setEstado('livre')
    } catch {
      setEstado('erro')
    }
  }

  return (
    <section className="section cdx" id="cds">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">{t('Logística nacional')}</span>
            <h2 className="h2">{t('Encontre o Centro de Distribuição mais perto da sua obra')}</h2>
          </div>
          <p className="lead">{t('Distribuidora de drywall e steel frame com {n} Centros de Distribuição no Sudeste, Sul e Nordeste. Digite o CEP e veja onde comprar drywall mais perto da sua obra.').replace('{n}', String(CDS.length))}</p>
        </div>

        <div className="cdx__palco">
          <div className="cdx__mapa">
            <div ref={mapaEl} className="cdx__mapa-tela" role="region" aria-label={t('Mapa dos Centros de Distribuição Fast')} />
            <div className="cdx__legenda" aria-hidden="true">
              <span><img src="/icon-fast.svg" alt="" width="14" height="14" />{t('Centro de Distribuição')}</span>
              {origem && <span><i className="is-obra" />{t('Sua obra')}</span>}
            </div>
          </div>

          <div className="cdx__painel">
            <form className="cdx__busca" onSubmit={enviar} noValidate>
              <label htmlFor="cdx-cep">{t('Onde é a sua obra?')}</label>
              <div className="cdx__campo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <input
                  id="cdx-cep" inputMode="numeric" autoComplete="postal-code" placeholder={t('Digite o CEP')}
                  value={cep} onChange={(e) => { setCep(fmtCep(e.target.value)); if (estado === 'erro') setEstado('livre') }}
                  aria-invalid={estado === 'erro'} aria-describedby="cdx-msg"
                />
                <button type="submit" className="cdx__ir" disabled={estado === 'buscando'}>
                  {estado === 'buscando' ? t('Buscando…') : t('Buscar')}
                </button>
              </div>
              <p id="cdx-msg" className={`cdx__msg ${estado === 'erro' ? 'is-erro' : ''}`} aria-live="polite">
                {estado === 'erro'
                  ? t('Não encontramos esse CEP. Confira os 8 números.')
                  : origem
                    ? <>{t('Obra em')} <b>{origem.cidade}/{origem.uf}</b> · {t('ordenados por distância')}</>
                    : t('Mostramos o Centro de Distribuição mais próximo e a distância até a obra.')}
              </p>
            </form>

            <ul className="cdx__lista" ref={trilho} onScroll={aoRolar}>
              {lista.map(({ cd, dist }, i) => {
                const on = cd.cidade === sel
                const perto = !!origem && i === 0
                return (
                  <li key={cd.cidade} className={`cdx__cd${on ? ' is-sel' : ''}${perto ? ' is-perto' : ''}`}>
                    <button type="button" className="cdx__cd-topo" onClick={() => setSel(cd.cidade)} aria-pressed={on}>
                      <span className="cdx__n">{cd.sigla}</span>
                      <span className="cdx__nome">
                        <span className="cdx__selo">{t('Centro de Distribuição')}</span>
                        {cd.cidade}
                        <small>{cd.municipio !== cd.cidade ? `${cd.municipio} · ` : ''}{cd.uf}</small>
                      </span>
                      <span className="cdx__km">{perto && <small>{t('Mais próximo')}</small>}{dist !== null ? fmtKm(dist, t) : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>}</span>
                    </button>
                    <div className="cdx__cd-mais">
                      <div>
                        {cd.endereco && <p className="cdx__end">{cd.endereco}</p>}
                        <div className="cdx__acoes">
                          <a className="cdx__bt cdx__bt--wa" target="_blank" rel="noopener" href={wa(
                            origem
                              ? t('Olá! Minha obra é no CEP {cep} ({cidade}/{uf}). Quero cotar no atacado com o Centro de Distribuição de {cd}.')
                                .replace('{cep}', fmtCep(origem.cep)).replace('{cidade}', origem.cidade).replace('{uf}', origem.uf).replace('{cd}', cd.cidade)
                              : t('Olá! Quero cotar no atacado com o Centro de Distribuição de {cd}.').replace('{cd}', cd.cidade),
                          )}>{t('Cotar pelo WhatsApp')}</a>
                          <a className="cdx__bt" target="_blank" rel="noopener" href={origem
                            ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origem.cep)}&destination=${encodeURIComponent(destino(cd))}`
                            : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destino(cd))}`}>
                            {t('Como chegar')}
                          </a>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="sb-nav cdx__nav">
              <span className="sb-nav__conta" aria-live="polite">
                {String(idx + 1).padStart(2, '0')} <i>/ {String(lista.length).padStart(2, '0')}</i>
              </span>
              <span className="sb-nav__setas">
                <button type="button" aria-label={t('Centro de Distribuição anterior')} disabled={idx === 0} onClick={() => irPara(idx - 1)}><Seta /></button>
                <button type="button" aria-label={t('Próximo Centro de Distribuição')} disabled={idx === lista.length - 1} onClick={() => irPara(sel ? idx + 1 : 1)}><Seta /></button>
              </span>
            </div>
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
