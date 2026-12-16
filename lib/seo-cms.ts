/* CMS FAST → SEO: título e descrição que a equipe definir no painel (Marketing → SEO) valem por
   cima dos do código, página por página. Sem nada definido, ou com o CMS fora do ar, a página fica
   com os metadados de sempre. Guardado por 60 s; o aviso do CMS (api/cms-revalidate) renova na hora. */

import type { Metadata } from 'next'
import { seoDoCms } from './cms'

export async function comSeoDoCms(caminho: string, metadata: Metadata | Promise<Metadata>): Promise<Metadata> {
  const base = await metadata
  const ajuste = (await seoDoCms())?.[caminho.replace(/\/$/, '') || '/']
  if (!ajuste || (!ajuste.title && !ajuste.description)) return base
  const social = { ...(ajuste.title && { title: ajuste.title }), ...(ajuste.description && { description: ajuste.description }) }
  return {
    ...base,
    ...(ajuste.title && { title: { absolute: ajuste.title } }),
    ...(ajuste.description && { description: ajuste.description }),
    ...(base.openGraph && { openGraph: { ...base.openGraph, ...social } }),
    ...(base.twitter && { twitter: { ...base.twitter, ...social } }),
  }
}
