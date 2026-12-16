import Pagina from '../../_pagina'
import { comSeoDoCms } from '@/lib/seo-cms'
import { metadataEs } from '@/app/_raiz'

export async function generateMetadata() {
  const seo = await comSeoDoCms('/es', metadataEs)
  return seo === metadataEs ? {} : seo
}

export default function Page() {
  return <Pagina idioma="es" />
}
