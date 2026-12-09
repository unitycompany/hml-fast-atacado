'use client'

import { useEffect, useState, type CSSProperties } from 'react'

/** Contorno do produto em cada foto (fração do arquivo), calculado uma vez por visita. */
type Caixa = { x: number; y: number; w: number; h: number; ar: number }
const cache = new Map<string, Caixa | null>()

/**
 * As fotos do catálogo têm bastante branco em volta do produto. Na miniatura
 * do carrinho isso deixa o produto minúsculo, então aqui medimos o contorno
 * (pixels que não são branco nem transparentes) e enquadramos só ele:
 * o produto aparece inteiro, ocupando a miniatura.
 */
function medir(src: string): Promise<Caixa | null> {
  return new Promise((ok) => {
    const img = new Image()
    img.onload = () => {
      try {
        const W = img.naturalWidth
        const H = img.naturalHeight
        const k = Math.min(1, 300 / Math.max(W, H)) // amostra reduzida: rápido e suficiente
        const c = document.createElement('canvas')
        c.width = Math.max(1, Math.round(W * k))
        c.height = Math.max(1, Math.round(H * k))
        const ctx = c.getContext('2d', { willReadFrequently: true })
        if (!ctx) return ok(null)
        ctx.drawImage(img, 0, 0, c.width, c.height)
        const d = ctx.getImageData(0, 0, c.width, c.height).data
        let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1
        for (let y = 0; y < c.height; y++) {
          for (let x = 0; x < c.width; x++) {
            const i = (y * c.width + x) * 4
            const fundo = d[i + 3] < 20 || (d[i] > 244 && d[i + 1] > 244 && d[i + 2] > 244)
            if (fundo) continue
            if (x < x0) x0 = x
            if (x > x1) x1 = x
            if (y < y0) y0 = y
            if (y > y1) y1 = y
          }
        }
        if (x1 < 0) return ok(null)
        ok({ x: x0 / c.width, y: y0 / c.height, w: (x1 - x0 + 1) / c.width, h: (y1 - y0 + 1) / c.height, ar: W / H })
      } catch {
        ok(null)
      }
    }
    img.onerror = () => ok(null)
    img.src = src
  })
}

export default function FotoRecortada({ src, folga = 0.08 }: { src: string; folga?: number }) {
  const [caixa, setCaixa] = useState<Caixa | null | undefined>(cache.get(src))

  useEffect(() => {
    if (cache.has(src)) { setCaixa(cache.get(src)); return }
    let vivo = true
    medir(src).then((r) => { cache.set(src, r); if (vivo) setCaixa(r) })
    return () => { vivo = false }
  }, [src])

  let estilo: CSSProperties = { width: '100%', height: '100%', objectFit: 'contain' }
  if (caixa) {
    // tudo em % da miniatura (quadrada): o produto ocupa (1 - 2·folga) no lado maior
    const util = 1 - 2 * folga
    const ladoW = caixa.w * caixa.ar // largura do produto na mesma escala da altura
    const s = util / Math.max(ladoW, caixa.h) // altura do arquivo, em frações da miniatura
    const largura = s * caixa.ar
    estilo = {
      position: 'absolute',
      maxWidth: 'none',
      width: `${largura * 100}%`,
      height: `${s * 100}%`,
      left: `${((1 - ladoW * s) / 2 - caixa.x * largura) * 100}%`,
      top: `${((1 - caixa.h * s) / 2 - caixa.y * s) * 100}%`,
    }
  }
  return <img src={src} alt="" loading="lazy" decoding="async" style={estilo} />
}
