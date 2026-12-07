'use client'

import { createContext, useContext, useMemo } from 'react'
import { tradutor, type Idioma } from './index'
import { orcamento } from '@/content/orcamento'

const Ctx = createContext<Idioma>('pt')

export function IdiomaProvider({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return <Ctx.Provider value={idioma}>{children}</Ctx.Provider>
}

/** idioma atual, `t` para traduzir e `orc` para o link do pedido de cotação (abre o formulário) */
export function useIdioma() {
  const idioma = useContext(Ctx)
  return useMemo(() => {
    const t = tradutor(idioma)
    return { idioma, t, orc: (contexto?: string) => orcamento(contexto) }
  }, [idioma])
}
