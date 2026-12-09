import { NextResponse } from 'next/server'

/**
 * Recebe o pedido de cotação do formulário e repassa ao n8n, que cria o card
 * no CRM. Passa pelo servidor (e não direto do navegador) para não depender de
 * CORS no n8n e para não expor a URL do webhook no JS da página.
 *
 * A URL pode ser trocada sem mexer no código: variável LEAD_WEBHOOK_URL no Vercel.
 */
const WEBHOOK = process.env.LEAD_WEBHOOK_URL || 'https://n8n.unitycompany.com.br/webhook/fastsistemas-produtosematacado'

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: Request) {
  let corpo: Record<string, unknown>
  try {
    corpo = await req.json()
  } catch {
    return NextResponse.json({ ok: false, erro: 'json' }, { status: 400 })
  }

  // campo-isca: robôs preenchem, gente não vê
  if (texto(corpo.site, 200)) return NextResponse.json({ ok: true })

  const nome = texto(corpo.nome, 120)
  const telefone = texto(corpo.telefone, 30)
  const digitos = telefone.replace(/\D/g, '')
  // o site atende só revendedores: sem motivo no corpo, vale "Revenda"
  const motivo = texto(corpo.motivo, 80) || 'Revenda'
  const materiais = texto(corpo.materiais, 4000)
  const observacoes = texto(corpo.observacoes, 2000)
  // carrinho: itens em pallet fechado ou caixa fechada (components/Orcamento.tsx)
  const itens = (Array.isArray(corpo.itens) ? corpo.itens : []).slice(0, 60).flatMap((i) => {
    const o = (i ?? {}) as Record<string, unknown>
    const produto = texto(o.produto, 120)
    // produto exato com as escolhas, ex.: "Guia drywall G48 · Normatizado"
    const nomeItem = texto(o.nome, 200) || produto
    const unidade = texto(o.unidade, 40)
    const quantidade = Math.max(1, Math.min(999, Math.floor(Number(o.quantidade)) || 1))
    const especificacao: Record<string, string> = {}
    if (o.especificacao && typeof o.especificacao === 'object') {
      for (const [k, v] of Object.entries(o.especificacao as Record<string, unknown>).slice(0, 6)) {
        const chave = texto(k, 40)
        const valor = texto(v, 80)
        if (chave && valor) especificacao[chave] = valor
      }
    }
    return produto && (unidade === 'Pallet fechado' || unidade === 'Caixa fechada')
      ? [{ produto, nome: nomeItem, especificacao, quantidade, unidade }]
      : []
  })
  // sem ao menos um produto na lista o pedido não entra (observação sozinha não basta)
  if (nome.length < 2 || digitos.length < 10 || materiais.length < 3 || !itens.length) {
    return NextResponse.json({ ok: false, erro: 'campos' }, { status: 422 })
  }

  const extras: Record<string, string> = {}
  for (const chave of ['contexto', 'origem', 'idioma', 'pagina', 'referrer', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']) {
    const v = texto(corpo[chave], 500)
    if (v) extras[chave] = v
  }

  const lead = {
    formulario: 'atacado',
    nome,
    telefone,
    telefoneDigitos: digitos.startsWith('55') && digitos.length > 11 ? digitos : `55${digitos}`,
    motivo,
    materiais,
    itens,
    observacoes,
    ...extras,
    enviadoEm: new Date().toISOString(),
  }

  try {
    const r = await fetch(WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10000),
    })
    if (!r.ok) {
      console.error('[lead] n8n respondeu', r.status)
      return NextResponse.json({ ok: false, erro: 'webhook' }, { status: 502 })
    }
  } catch (e) {
    console.error('[lead] falha ao chamar o n8n', e)
    return NextResponse.json({ ok: false, erro: 'webhook' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
