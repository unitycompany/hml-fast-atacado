'use client'

import { useEffect } from 'react'

/**
 * Animação suave de clique em toda a página: o elemento clicado (botão, link,
 * cartão, filtro, pergunta...) dá um "aperto" curto e volta. Usa a propriedade
 * `scale` numa animação CSS (.is-toque), então não briga com os `transform`
 * de hover que cada componente já tem. Desliga com prefers-reduced-motion.
 */
const ALVOS = 'a, button, [role="button"], label.orc__opcao'

export default function Toque() {
  useEffect(() => {
    const aoApertar = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(ALVOS)
      if (!el) return
      el.classList.remove('is-toque')
      void el.offsetWidth // reinicia a animação em cliques seguidos
      el.classList.add('is-toque')
    }
    const aoFim = (e: AnimationEvent) => {
      if (e.animationName === 'toque') (e.target as HTMLElement).classList.remove('is-toque')
    }
    document.addEventListener('pointerdown', aoApertar, { passive: true })
    document.addEventListener('animationend', aoFim)
    return () => {
      document.removeEventListener('pointerdown', aoApertar)
      document.removeEventListener('animationend', aoFim)
    }
  }, [])
  return null
}
