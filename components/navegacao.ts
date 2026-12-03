'use client'

import { usePathname } from 'next/navigation'
import { ROTA } from '@/i18n'
import { useIdioma } from '@/i18n/contexto'
import { politicaNoOutroIdioma } from '@/content/politicas'

/**
 * Links de seção (#produtos, #cds...) que funcionam fora da home: na própria
 * home ficam como âncora pura; nas outras páginas (políticas) voltam para a
 * home do idioma (/#produtos, /es#produtos).
 */
export function useNavegacao() {
  const { idioma } = useIdioma()
  const caminho = usePathname()
  const inicio = ROTA[idioma]
  const emHome = !caminho || caminho.replace(/\/+$/, '') === inicio.replace(/\/+$/, '')
  const base = inicio === '/' ? '/' : inicio
  const ancora = (href: string) => (emHome || !href.startsWith('#') ? href : `${base}${href}`)
  const outro = idioma === 'pt' ? 'es' : 'pt'
  /** mesma página no outro idioma (política equivalente ou a home) */
  const rotaOutroIdioma = politicaNoOutroIdioma(caminho) ?? ROTA[outro]
  return { emHome, ancora, rotaOutroIdioma }
}
