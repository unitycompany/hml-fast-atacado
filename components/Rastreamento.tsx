'use client'

import { useEffect } from 'react'
import { dadosOrcamento, idCta, localCta, slugRastreio, trackCta, trackPhoneClick } from '@/lib/rastreamento'
import { ANCORA_ORCAMENTO } from '@/content/orcamento'

/** Texto do link com espaço entre os blocos ("Placo" + "8 placas" → "Placo 8 placas"). */
function textoDe(el: Element): string {
  const partes: string[] = []
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  while (w.nextNode()) {
    const s = w.currentNode.textContent?.trim()
    if (s) partes.push(s)
  }
  return partes.join(' ')
}

/**
 * Mede todo clique em <a> do site (está no layout raiz, então vale para qualquer página
 * nova sem código extra). tel: → phone_click; o resto → cta_click, com cta_id/cta_local
 * montados pelas regras de lib/rastreamento.ts.
 */
export default function Rastreamento() {
  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      const alvo = (e.target as Element | null)?.closest?.('a[href]')
      if (!alvo) return
      const href = alvo.getAttribute('href') ?? ''
      if (!href || href === '#') return
      const rotulo = (alvo.getAttribute('aria-label') || textoDe(alvo)).replace(/\s+/g, ' ').trim().slice(0, 100)

      try {
        if (href.startsWith('tel:')) {
          trackPhoneClick(href, rotulo || 'Telefone')
          return
        }
        const produto = href.startsWith(ANCORA_ORCAMENTO) ? dadosOrcamento(href).produto : ''
        trackCta(idCta(href, alvo), href, localCta(alvo), rotulo, slugRastreio(produto))
      } catch {
        // rastreamento nunca pode travar a navegação
      }
    }
    // fase de captura: mede antes de outros componentes tratarem o clique (ex.: Orcamento)
    document.addEventListener('click', aoClicar, true)
    return () => document.removeEventListener('click', aoClicar, true)
  }, [])

  return null
}
