'use client'

import { createContext, useContext, useMemo } from 'react'
import { tradutor, type Idioma } from './index'
import { MENSAGEM_PADRAO, wa as waLink } from '@/content/whatsapp'

const Ctx = createContext<Idioma>('pt')

export function IdiomaProvider({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return <Ctx.Provider value={idioma}>{children}</Ctx.Provider>
}

/** idioma atual, `t` para traduzir e `wa` com a mensagem já traduzida */
export function useIdioma() {
  const idioma = useContext(Ctx)
  return useMemo(() => {
    const t = tradutor(idioma)
    return { idioma, t, wa: (msg: string = MENSAGEM_PADRAO) => waLink(t(msg)) }
  }, [idioma])
}
