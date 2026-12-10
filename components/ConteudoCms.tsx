'use client'

import { createContext, useContext } from 'react'
import { montarConteudo, type Conteudo } from '@/content/editavel'

/** Conteúdo editável já junto com o código (montado no servidor, em app/_pagina.tsx). */
const Ctx = createContext<Conteudo | null>(null)

export function ConteudoProvider({ conteudo, children }: { conteudo: Conteudo; children: React.ReactNode }) {
  return <Ctx.Provider value={conteudo}>{children}</Ctx.Provider>
}

let padrao: Conteudo | null = null

/** Fora do provedor (ex.: páginas que não leem o CMS), vale o conteúdo do código. */
export function useConteudo(): Conteudo {
  return useContext(Ctx) ?? (padrao ??= montarConteudo(null, 'pt'))
}
