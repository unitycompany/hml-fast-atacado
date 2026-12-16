import Pagina from '../_pagina'
import { comSeoDoCms } from '@/lib/seo-cms'
import { metadataPt } from '@/app/_raiz'

export async function generateMetadata() {
  const seo = await comSeoDoCms('/', metadataPt)
  return seo === metadataPt ? {} : seo
}

export default function Page() {
  return <Pagina idioma="pt" />
}
