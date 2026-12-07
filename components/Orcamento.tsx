'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ANCORA_ORCAMENTO, MOTIVOS } from '@/content/orcamento'
import { useIdioma } from '@/i18n/contexto'

/** (21) 99288-2282 enquanto digita; guarda só os dígitos para validar. */
function mascara(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

/** Parâmetros de campanha, para o CRM saber de onde veio o lead. */
function campanha(): Record<string, string> {
  const dados: Record<string, string> = {}
  const q = new URLSearchParams(window.location.search)
  for (const chave of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']) {
    const v = q.get(chave)
    if (v) dados[chave] = v
  }
  return dados
}

type Erros = { nome?: string; telefone?: string; motivo?: string; materiais?: string }
type Etapa = 'form' | 'enviando' | 'ok' | 'falha'

/**
 * Botão flutuante + formulário de pedido de cotação do atacado.
 * Não abre WhatsApp: o pedido vai para /api/lead → n8n → card no CRM, e o
 * time de atacado entra em contato. Qualquer <a href="#orcamento..."> da
 * página abre este formulário (ver content/orcamento.ts).
 */
export default function Orcamento() {
  const { idioma, t } = useIdioma()
  const [aberto, setAberto] = useState(false)
  const [etapa, setEtapa] = useState<Etapa>('form')
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [motivo, setMotivo] = useState('')
  const [materiais, setMateriais] = useState('')
  const [isca, setIsca] = useState('')
  const [erros, setErros] = useState<Erros>({})

  const contexto = useRef('')
  const origem = useRef('')
  const voltarPara = useRef<HTMLElement | null>(null)
  const campoNome = useRef<HTMLInputElement>(null)
  const campoTelefone = useRef<HTMLInputElement>(null)
  const campoMotivo = useRef<HTMLInputElement>(null)
  const campoMateriais = useRef<HTMLTextAreaElement>(null)

  const fechar = useCallback(() => {
    setAberto(false)
    setErros({})
    setEtapa((e) => (e === 'ok' ? 'form' : e === 'enviando' ? e : 'form'))
    voltarPara.current?.focus()
  }, [])

  // Todo link para #orcamento (CTAs, menu, cartões de produto) abre o formulário.
  useEffect(() => {
    function abrir(href: string, alvo: HTMLElement | null) {
      const q = new URLSearchParams(href.split('?')[1] ?? '')
      contexto.current = q.get('c') ?? ''
      const produto = q.get('p')
      if (produto) {
        // acrescenta o produto à lista, sem repetir nem apagar o que já foi escrito
        setMateriais((m) => (m.toLowerCase().includes(produto.toLowerCase()) ? m : (m.trim() ? `${m.trim()}\n` : '') + `${produto}: `))
      }
      origem.current = alvo?.getAttribute('aria-label') || alvo?.textContent?.trim() || 'Link direto'
      voltarPara.current = alvo
      setErros({})
      setEtapa((x) => (x === 'enviando' ? x : 'form'))
      setAberto(true)
    }
    function aoClicar(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const alvo = (e.target as HTMLElement | null)?.closest?.('a')
      const href = alvo?.getAttribute('href') ?? ''
      if (!alvo || !href.startsWith(ANCORA_ORCAMENTO)) return
      e.preventDefault()
      abrir(href, alvo)
    }
    // Clique antes de a página terminar de carregar (ou link compartilhado com
    // #orcamento): o endereço já tem a âncora, então o formulário abre ao montar.
    function pelaAncora() {
      if (!location.hash.startsWith(ANCORA_ORCAMENTO)) return
      abrir(location.hash, null)
      history.replaceState(null, '', location.pathname + location.search)
    }
    pelaAncora()
    document.addEventListener('click', aoClicar)
    window.addEventListener('hashchange', pelaAncora)
    return () => {
      document.removeEventListener('click', aoClicar)
      window.removeEventListener('hashchange', pelaAncora)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('modal-open', aberto)
    return () => document.body.classList.remove('modal-open')
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    campoNome.current?.focus()
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === 'Escape') fechar()
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto, fechar])

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (etapa === 'enviando') return
    const limpo = nome.trim()
    const digitos = telefone.replace(/\D/g, '')
    const lista = materiais.trim()
    const achados: Erros = {}
    if (limpo.length < 2) achados.nome = t('Preencha o seu nome.')
    if (!digitos) achados.telefone = t('Preencha o seu telefone.')
    else if (digitos.length < 10) achados.telefone = t('Telefone incompleto: escreva com o DDD.')
    if (!motivo) achados.motivo = t('Escolha o motivo da compra.')
    if (lista.length < 3) achados.materiais = t('Conte quais materiais e quantidades você precisa.')
    if (Object.keys(achados).length) {
      setErros(achados)
      const primeiro = achados.nome ? campoNome : achados.telefone ? campoTelefone : achados.motivo ? campoMotivo : campoMateriais
      primeiro.current?.focus()
      return
    }
    setErros({})
    setEtapa('enviando')

    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: limpo,
          telefone,
          motivo, // sempre em português, para o CRM receber o mesmo valor nos dois idiomas
          materiais: lista,
          contexto: contexto.current,
          origem: origem.current,
          idioma,
          pagina: window.location.href,
          referrer: document.referrer || '',
          site: isca,
          ...campanha(),
        }),
      })
      if (!r.ok) throw new Error(String(r.status))
      setEtapa('ok')
      setNome('')
      setTelefone('')
      setMotivo('')
      setMateriais('')
      // evento para o GTM medir a conversão
      ;(window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: 'lead_atacado', motivo })
    } catch {
      setEtapa('falha')
    }
  }

  const limpaErro = (campo: keyof Erros) => { if (erros[campo]) setErros((a) => ({ ...a, [campo]: undefined })) }

  return (
    <>
      {/* o botão é um montante de drywall (aço galvanizado) visto pelo lado aberto: abas em cima e
          embaixo, a alma no meio com o texto e o furo perto da ponta */}
      <a className="orc-float" href={ANCORA_ORCAMENTO} aria-label={t('Pedir cotação no atacado')}>
        <svg className="orc-float__perfil" viewBox="0 0 240 64" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="mt-alma" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7f868c" />
              <stop offset=".2" stopColor="#b9bfc4" />
              <stop offset=".55" stopColor="#dfe3e6" />
              <stop offset="1" stopColor="#a3a9ae" />
            </linearGradient>
            <linearGradient id="mt-brilho" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".45" stopColor="#fff" stopOpacity=".35" />
              <stop offset=".6" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="mt-reflexo" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="mt-furo" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="64">
              <rect width="240" height="64" fill="#fff" />
              <ellipse cx="207" cy="32" rx="8" ry="7.5" fill="#000" />
            </mask>
          </defs>
          {/* aba de cima, com a dobra (lábio) na borda */}
          <path d="M6 3h228l-8 12H14z" fill="#eef0f2" />
          <path d="M6 3h228v3H6z" fill="#fbfcfc" />
          {/* alma, com o furo vazado (a máscara deixa o fundo da página aparecer) */}
          <g mask="url(#mt-furo)">
            <path d="M14 15h212v34H14z" fill="url(#mt-alma)" />
            <path d="M14 15h212v34H14z" fill="url(#mt-brilho)" />
            {/* reflexo que corre pela chapa de tempos em tempos (CSS: .orc-float__reflexo) */}
            <path className="orc-float__reflexo" d="M-40 15h26l-14 34h-26z" fill="url(#mt-reflexo)" />
          </g>
          {/* aba de baixo, mais escura */}
          <path d="M14 49h212l8 12H6z" fill="#6f767c" />
          <path d="M6 58h228v3H6z" fill="#8d9399" />
          {/* corte da ponta esquerda: a seção em U */}
          <path d="M6 3l8 12v34l-8 12" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.2" />
          {/* furo da alma */}
          {/* borda do furo: sombra em cima, brilho embaixo */}
          <path d="M199 32a8 7.5 0 0 1 16 0" fill="none" stroke="#5c6369" strokeOpacity=".7" strokeWidth="1.2" />
          <path d="M199.2 33.5a8 7.5 0 0 0 15.6 0" fill="none" stroke="#ffffff" strokeOpacity=".6" strokeWidth="1.2" />
        </svg>
        <span>{t('Pedir cotação')}</span>
      </a>

      <div className="orc" id="orcamento" hidden={!aberto} onClick={(e) => e.target === e.currentTarget && fechar()}>
        <div className="orc__card" role="dialog" aria-modal="true" aria-labelledby="orc-titulo">
          <button type="button" className="orc__x" id="orc-fechar" aria-label={t('Fechar')} onClick={fechar}>
            <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" /></svg>
          </button>

          {etapa === 'ok' ? (
            <div className="orc__ok" role="status">
              <span className="orc__ok-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
              <h2 id="orc-titulo">{t('Pedido recebido!')}</h2>
              <p>{t('O nosso time de atacado vai analisar a sua lista e entrar em contato pelo telefone informado. Não é preciso enviar de novo: é só aguardar o nosso retorno.')}</p>
              <button type="button" className="btn orc__enviar" onClick={fechar}>{t('Fechar')}</button>
            </div>
          ) : (
            <>
              <span className="orc__selo">{t('Somente compras em grande volume')}</span>
              <h2 id="orc-titulo">{t('Pedir cotação no atacado')}</h2>
              <p className="orc__sub">{t('Envie a sua lista de materiais. O nosso time de atacado analisa o pedido e entra em contato com você pelo telefone informado.')}</p>

              {/* id fixo: é por ele que o GTM identifica este formulário */}
              <form id="contactForm" name="contactForm" onSubmit={enviar} noValidate>
                <div className="orc__duplo">
                  <div className={`orc__campo${erros.nome ? ' is-erro' : ''}`}>
                    <label htmlFor="orc-nome">{t('Nome')} <span className="orc__req" aria-hidden="true">*</span></label>
                    <input
                      id="orc-nome" name="nome" ref={campoNome} value={nome}
                      onChange={(e) => { setNome(e.target.value); limpaErro('nome') }}
                      type="text" autoComplete="name" placeholder={t('Como podemos te chamar?')} required
                      aria-invalid={erros.nome ? true : undefined} aria-describedby={erros.nome ? 'orc-nome-erro' : undefined}
                    />
                    <p className="orc__erro" id="orc-nome-erro" role="alert" hidden={!erros.nome}>{erros.nome}</p>
                  </div>
                  <div className={`orc__campo${erros.telefone ? ' is-erro' : ''}`}>
                    <label htmlFor="orc-tel">{t('Telefone com DDD')} <span className="orc__req" aria-hidden="true">*</span></label>
                    <input
                      id="orc-tel" name="telefone" ref={campoTelefone} value={telefone}
                      onChange={(e) => { setTelefone(mascara(e.target.value)); limpaErro('telefone') }}
                      type="tel" inputMode="numeric" autoComplete="tel" placeholder={t('(11) 99999-9999')} required
                      aria-invalid={erros.telefone ? true : undefined} aria-describedby={erros.telefone ? 'orc-tel-erro' : undefined}
                    />
                    <p className="orc__erro" id="orc-tel-erro" role="alert" hidden={!erros.telefone}>{erros.telefone}</p>
                  </div>
                </div>

                <fieldset className={`orc__campo orc__motivos${erros.motivo ? ' is-erro' : ''}`} aria-describedby={erros.motivo ? 'orc-motivo-erro' : undefined}>
                  <legend>{t('Para que é a compra?')} <span className="orc__req" aria-hidden="true">*</span></legend>
                  <div className="orc__opcoes">
                    {MOTIVOS.map((m, i) => (
                      <label key={m} className="orc__opcao">
                        <input
                          type="radio" name="motivo" value={m} checked={motivo === m} ref={i === 0 ? campoMotivo : undefined}
                          onChange={() => { setMotivo(m); limpaErro('motivo') }}
                        />
                        <span>{t(m)}</span>
                      </label>
                    ))}
                  </div>
                  <p className="orc__erro" id="orc-motivo-erro" role="alert" hidden={!erros.motivo}>{erros.motivo}</p>
                </fieldset>

                <div className={`orc__campo${erros.materiais ? ' is-erro' : ''}`}>
                  <label htmlFor="orc-materiais">{t('Materiais e quantidades')} <span className="orc__req" aria-hidden="true">*</span></label>
                  <textarea
                    id="orc-materiais" name="materiais" ref={campoMateriais} value={materiais} rows={4}
                    onChange={(e) => { setMateriais(e.target.value); limpaErro('materiais') }}
                    placeholder={t('Ex.: 300 placas ST 12,5 mm, 200 montantes 70 mm, 100 guias 70 mm. Pode colar a lista da obra.')}
                    required aria-invalid={erros.materiais ? true : undefined}
                    aria-describedby={erros.materiais ? 'orc-materiais-erro' : 'orc-materiais-dica'}
                  />
                  <p className="orc__dica" id="orc-materiais-dica" hidden={!!erros.materiais}>{t('Quanto mais completa a lista, mais rápida e precisa a cotação.')}</p>
                  <p className="orc__erro" id="orc-materiais-erro" role="alert" hidden={!erros.materiais}>{erros.materiais}</p>
                </div>

                {/* campo-isca contra robôs: escondido de quem usa a página */}
                <div className="orc__isca" aria-hidden="true">
                  <label htmlFor="orc-site">Site</label>
                  <input id="orc-site" name="site" type="text" tabIndex={-1} autoComplete="off" value={isca} onChange={(e) => setIsca(e.target.value)} />
                </div>

                <button type="submit" className="btn orc__enviar" id="orc-enviar" disabled={etapa === 'enviando'}>
                  {etapa === 'enviando' ? t('Enviando…') : t('Enviar pedido de cotação')}
                </button>

                <p className="orc__erro orc__falha" role="alert" hidden={etapa !== 'falha'}>
                  {t('Não conseguimos enviar o seu pedido agora. Tente de novo em instantes.')}
                </p>
                <p className="orc__nota">{t('Não é preciso nos chamar: o retorno é feito pelo nosso time de atacado.')}</p>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  )
}
