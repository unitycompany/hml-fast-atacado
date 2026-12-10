/* Aviso de publicação do CMS FAST: quando o banner, um artigo ou o rastreamento mudam no
   painel, o CMS chama este endereço e o site atualiza na hora, sem esperar os 60 s de cache.
   Endereço cadastrado no CMS (Integrações): https://atacado.fastsistemasconstrutivos.com.br/api/cms-revalidate */
import { timingSafeEqual } from 'node:crypto'
import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'
import { CMS_TAG } from '@/lib/cms'

function segredoConfere(recebido: string | null) {
  const esperado = process.env.CMS_REVALIDATE_SECRET ?? ''
  if (!esperado || !recebido) return false
  const a = Buffer.from(recebido)
  const b = Buffer.from(esperado)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  if (!segredoConfere(request.headers.get('x-cms-secret'))) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  const { paths = [] } = (await request.json().catch(() => ({}))) as { paths?: unknown[] }
  const caminhos = paths.filter((p): p is string => typeof p === 'string' && p.startsWith('/') && !p.startsWith('//'))
  revalidateTag(CMS_TAG)
  // O GTM e o banner ficam no layout e na home: "/" com 'layout' renova todas as páginas.
  revalidatePath('/', 'layout')
  for (const caminho of caminhos) revalidatePath(caminho)
  return NextResponse.json({ ok: true, revalidated: caminhos })
}
