'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ANCORA_ORCAMENTO } from '@/content/orcamento'
import { useIdioma } from '@/i18n/contexto'
import { Certo, Fechar } from './icones'
import FotoRecortada from './FotoRecortada'
import { dadosOrcamento, idCta, localCta, slugRastreio, trackLead } from '@/lib/rastreamento'
import { GRUPOS_PEDIDO, aoMudarPedido, eixosDoProduto, faltando, fotoProduto, juntar, lerPedido, nomeItem, novoItem, salvarPedido, textoPedido, type Item } from '@/lib/pedido'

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

type Erros = { nome?: string; telefone?: string; itens?: string }
type Etapa = 'form' | 'enviando' | 'ok' | 'falha'

/**
 * Pedido de revenda: carrinho com quantidades em pallet fechado ou caixa fechada.
 * O site do atacado atende só revendedores, por isso não há a pergunta
 * "Para que é a compra?": todo lead chega ao CRM com motivo = "Revenda".
 * Não abre WhatsApp: o pedido vai para /api/lead → n8n → card no CRM, e o
 * time de atacado entra em contato. Qualquer <a href="#orcamento..."> da
 * página abre este formulário (ver content/orcamento.ts); com `p` no link,
 * o produto entra no carrinho.
 */
export default function Orcamento() {
  const { idioma, t } = useIdioma()
  const [aberto, setAberto] = useState(false)
  const [etapa, setEtapa] = useState<Etapa>('form')
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [itens, setItensEstado] = useState<Item[]>([])
  const [escolha, setEscolha] = useState('')
  const [observacoes, setObservacoes] = useState('')
  const [isca, setIsca] = useState('')
  const [erros, setErros] = useState<Erros>({})

  const contexto = useRef('')
  const origem = useRef('')
  // botão que abriu o formulário, para o generate_lead (mesmos nomes do cta_click)
  const cta = useRef({ id: '', local: '', produto: '' })
  const voltarPara = useRef<HTMLElement | null>(null)
  const campoNome = useRef<HTMLInputElement>(null)
  const campoTelefone = useRef<HTMLInputElement>(null)
  const campoEscolha = useRef<HTMLSelectElement>(null)
  const tRef = useRef(t)
  tRef.current = t

  // carrinho guardado no navegador (lib/pedido.ts), em sincronia com o header
  useEffect(() => {
    setItensEstado(lerPedido())
    return aoMudarPedido(setItensEstado)
  }, [])
  const setItens = useCallback((fn: (a: Item[]) => Item[]) => {
    salvarPedido(fn(lerPedido()))
  }, [])

  /** Nome do produto em português (no /es o link do cartão chega traduzido). */
  const nomeBase = useCallback((nome: string) => {
    const alvo = nome.trim().toLowerCase()
    for (const g of GRUPOS_PEDIDO) {
      for (const p of g.produtos) if (p.toLowerCase() === alvo || tRef.current(p).toLowerCase() === alvo) return p
    }
    return nome.trim()
  }, [])

  /**
   * Produto sem variação: entra uma vez só. Com variação (medida, espessura…):
   * cada clique abre uma linha nova para escolher, a não ser que já exista uma
   * linha desse produto esperando a escolha.
   */
  const adicionar = useCallback((nome: string) => {
    const produto = nomeBase(nome)
    if (!produto) return
    const varia = eixosDoProduto(produto).length > 0
    setItens((a) => {
      const repete = a.some((i) => i.produto === produto && (!varia || faltando(i).length > 0))
      return repete ? a : [...a, novoItem(produto)]
    })
    setErros((e) => (e.itens ? { ...e, itens: undefined } : e))
  }, [nomeBase, setItens])
  const mudar = (id: string, dados: Partial<Item>) =>
    setItens((a) => juntar(a.map((i) => (i.id === id ? { ...i, ...dados } : i))))
  const escolher = (item: Item, eixo: string, valor: string) => {
    mudar(item.id, { opcoes: { ...item.opcoes, [eixo]: valor } })
    setErros((e) => (e.itens ? { ...e, itens: undefined } : e))
  }
  const remover = (id: string) => setItens((a) => a.filter((i) => i.id !== id))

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
      // cartão de produto: o item entra no carrinho (sem repetir)
      if (produto) adicionar(produto)
      origem.current = alvo?.getAttribute('aria-label') || alvo?.textContent?.trim() || 'Link direto'
      cta.current = alvo
        ? { id: idCta(href, alvo), local: localCta(alvo), produto: slugRastreio(dadosOrcamento(href).produto) }
        : { id: 'orcamento_link_direto', local: 'conteudo', produto: slugRastreio(produto ?? '') }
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
  }, [adicionar])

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

  /*
   * Envio e rastreamento.
   * O GTM tem tags de conversão (Meta, GA4, Google Ads) no acionador nativo
   * "Envio de formulário" (gtm.formSubmit), que dispara a cada evento `submit`
   * do <form>, válido ou não. Para não gerar conversão falsa, o botão não é
   * type="submit": o clique (ou Enter) só valida e envia para /api/lead. O
   * `submit` nativo é disparado uma única vez, depois que o pedido foi aceito,
   * com os campos ainda preenchidos (os cookies de lead do GTM leem dali).
   */
  const formulario = useRef<HTMLFormElement>(null)

  function aoSubmeter(e: React.FormEvent<HTMLFormElement>) {
    // só o submit disparado por confirmarSubmit chega aqui; nada é enviado por este caminho
    e.preventDefault()
  }

  function confirmarSubmit() {
    const f = formulario.current
    if (!f) return
    if (typeof f.requestSubmit === 'function') f.requestSubmit()
    else f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
  }

  function aoTeclarNoForm(e: React.KeyboardEvent<HTMLFormElement>) {
    // Enter num campo de texto envia, como num formulário comum
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') {
      e.preventDefault()
      void enviar()
    }
  }

  async function enviar() {
    if (etapa === 'enviando') return
    const limpo = nome.trim()
    const digitos = telefone.replace(/\D/g, '')
    const obs = observacoes.trim()
    const achados: Erros = {}
    if (limpo.length < 2) achados.nome = t('Preencha o seu nome.')
    if (!digitos) achados.telefone = t('Preencha o seu telefone.')
    else if (digitos.length < 10) achados.telefone = t('Telefone incompleto: escreva com o DDD.')
    const incompleto = itens.find((i) => faltando(i).length)
    if (!itens.length && obs.length < 3) achados.itens = t('Adicione pelo menos um produto ao pedido.')
    else if (incompleto) {
      achados.itens = t('Escolha {o} de {p}.')
        .replace('{o}', faltando(incompleto).map((x) => t(x).toLowerCase()).join(t(' e ')))
        .replace('{p}', t(incompleto.produto))
    }
    if (Object.keys(achados).length) {
      setErros(achados)
      if (!achados.nome && !achados.telefone && incompleto) {
        document.querySelector<HTMLSelectElement>(`[data-item="${incompleto.id}"] select[data-falta]`)?.focus()
      } else {
        const primeiro = achados.nome ? campoNome : achados.telefone ? campoTelefone : campoEscolha
        primeiro.current?.focus()
      }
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
          motivo: 'Revenda', // o site atende só revendedores; mantém o campo que o CRM já usa
          materiais: textoPedido(itens, obs), // nomes e unidades sempre em português
          // nome = produto exato com as escolhas (ex.: "Guia drywall G48 · Normatizado")
          itens: itens.map((i) => ({ produto: i.produto, especificacao: i.opcoes, nome: nomeItem(i), quantidade: i.quantidade, unidade: i.unidade })),
          observacoes: obs,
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
      const qtd = itens.length
      // pedido aceito: agora sim o "Envio de formulário" do GTM (antes de limpar os campos)
      confirmarSubmit()
      setEtapa('ok')
      setNome('')
      setTelefone('')
      setItens(() => [])
      setObservacoes('')
      // conversão para o GTM (lib/rastreamento.ts) — sem nome, telefone nem itens do pedido
      trackLead({
        form_name: 'atacado',
        form_id: 'contactForm',
        button_id: cta.current.id,
        button_section: cta.current.local,
        product_id: cta.current.produto,
        extra: { motivo: 'revenda', itens: String(qtd) },
      })
    } catch {
      setEtapa('falha')
    }
  }

  const limpaErro = (campo: keyof Erros) => { if (erros[campo]) setErros((a) => ({ ...a, [campo]: undefined })) }

  return (
    <>
      <div className="orc" id="orcamento" hidden={!aberto} onClick={(e) => e.target === e.currentTarget && fechar()}>
        <div className="orc__card" role="dialog" aria-modal="true" aria-labelledby="orc-titulo">
          <button type="button" className="orc__x" id="orc-fechar" aria-label={t('Fechar')} onClick={fechar}>
            <Fechar />
          </button>

          {etapa === 'ok' ? (
            <div className="orc__ok" role="status">
              <span className="orc__ok-ic" aria-hidden="true">
                <Certo />
              </span>
              <h2 id="orc-titulo">{t('Pedido recebido!')}</h2>
              <p>{t('O nosso time de atacado vai analisar o seu pedido e entrar em contato pelo telefone informado. Não é preciso enviar de novo: é só aguardar o nosso retorno.')}</p>
              <button type="button" className="btn orc__enviar" onClick={fechar}>{t('Fechar')}</button>
            </div>
          ) : (
            <>
              <span className="orc__selo">{t('Exclusivo para revendedores')}</span>
              <h2 id="orc-titulo">{t('Monte o seu pedido de revenda')}</h2>
              <p className="orc__sub">{t('Escolha os produtos e as quantidades em pallet fechado ou caixa fechada. O nosso time de atacado monta a cotação para revenda e retorna pelo telefone informado.')}</p>

              {/* id fixo: é por ele que o GTM identifica este formulário */}
              <form id="contactForm" name="contactForm" ref={formulario} onSubmit={aoSubmeter} onKeyDown={aoTeclarNoForm} noValidate>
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

                <fieldset className={`orc__campo orc__pedido${erros.itens ? ' is-erro' : ''}`} aria-describedby={erros.itens ? 'orc-itens-erro' : undefined}>
                  <legend>{t('Produtos do pedido')} <span className="orc__req" aria-hidden="true">*</span></legend>

                  {itens.length ? (
                    <ul className="orc__itens">
                      {itens.map((i) => {
                        const nomeTela = t(i.produto)
                        const foto = fotoProduto(i.produto)
                        const eixos = eixosDoProduto(i.produto)
                        const falta = erros.itens ? faltando(i) : []
                        return (
                          <li key={i.id} className={`orc__item${falta.length ? ' is-erro' : ''}`} data-item={i.id}>
                            <span className="orc__item-foto" aria-hidden="true">
                              {foto ? <FotoRecortada src={foto} /> : <span>{nomeTela.charAt(0)}</span>}
                            </span>
                            <div className="orc__item-topo">
                              <span className="orc__item-nome">{nomeTela}</span>
                              <button type="button" className="orc__rm" aria-label={t('Remover {p}').replace('{p}', nomeTela)} onClick={() => remover(i.id)}>
                                <Fechar />
                              </button>
                            </div>
                            {eixos.length > 0 && (
                              <div className="orc__spec">
                                {eixos.map((e) => (
                                  e.valores.length === 1 ? (
                                    <span key={e.rotulo} className="orc__spec-fixo"><small>{t(e.rotulo)}</small>{e.valores[0].rotulo}</span>
                                  ) : (
                                    <label key={e.rotulo} className={`orc__spec-campo${falta.includes(e.rotulo) ? ' is-erro' : ''}`}>
                                      <small>{t(e.rotulo)}</small>
                                      <select
                                        value={i.opcoes[e.rotulo] ?? ''}
                                        data-falta={!i.opcoes[e.rotulo] ? '' : undefined}
                                        aria-label={`${t(e.rotulo)}: ${nomeTela}`}
                                        onChange={(ev) => escolher(i, e.rotulo, ev.target.value)}
                                      >
                                        <option value="" disabled>{t('Escolha')}</option>
                                        {e.valores.map((v) => <option key={v.valor} value={v.valor}>{t(v.rotulo)}</option>)}
                                      </select>
                                    </label>
                                  )
                                ))}
                              </div>
                            )}
                            <div className="orc__item-ctrl">
                              <div className="orc__qtd" role="group" aria-label={t('Quantidade de {p}').replace('{p}', nomeTela)}>
                                <button type="button" aria-label={t('Diminuir')} disabled={i.quantidade <= 1} onClick={() => mudar(i.id, { quantidade: i.quantidade - 1 })}>−</button>
                                <input
                                  type="text" inputMode="numeric" value={i.quantidade} aria-label={t('Quantidade')}
                                  onChange={(e) => mudar(i.id, { quantidade: Math.max(1, Math.min(999, Number(e.target.value.replace(/\D/g, '')) || 1)) })}
                                />
                                <button type="button" aria-label={t('Aumentar')} disabled={i.quantidade >= 999} onClick={() => mudar(i.id, { quantidade: i.quantidade + 1 })}>+</button>
                              </div>
                              <span className="orc__un">{t(i.unidade === 'Pallet fechado' ? (i.quantidade > 1 ? 'pallets fechados' : 'pallet fechado') : (i.quantidade > 1 ? 'caixas fechadas' : 'caixa fechada'))}</span>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="orc__vazio">{t('Nenhum produto ainda. Escolha abaixo ou use “Adicionar ao pedido” nos cartões do catálogo.')}</p>
                  )}

                  <select
                    id="orc-produto" className="orc__add" ref={campoEscolha} value={escolha} aria-label={t('Escolha um produto')}
                    onChange={(e) => { if (e.target.value) adicionar(e.target.value); setEscolha('') }}
                  >
                    <option value="">{itens.length ? t('+ Adicionar outro produto') : t('+ Escolha um produto')}</option>
                    {GRUPOS_PEDIDO.map((g) => (
                      <optgroup key={g.titulo} label={t(g.titulo)}>
                        {g.produtos.map((p) => (
                          <option key={p} value={p} disabled={!eixosDoProduto(p).length && itens.some((i) => i.produto === p)}>{t(p)}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <p className="orc__erro" id="orc-itens-erro" role="alert" hidden={!erros.itens}>{erros.itens}</p>
                </fieldset>

                <div className="orc__campo">
                  <label htmlFor="orc-obs">{t('Observações')} <span className="orc__opc">{t('(opcional)')}</span></label>
                  <textarea
                    id="orc-obs" name="observacoes" value={observacoes} rows={3}
                    onChange={(e) => { setObservacoes(e.target.value); limpaErro('itens') }}
                    placeholder={t('Ex.: espessura das placas, medida dos perfis, outros produtos ou CD de retirada.')}
                  />
                </div>

                {/* campo-isca contra robôs: escondido de quem usa a página */}
                <div className="orc__isca" aria-hidden="true">
                  <label htmlFor="orc-site">Site</label>
                  <input id="orc-site" name="site" type="text" tabIndex={-1} autoComplete="off" value={isca} onChange={(e) => setIsca(e.target.value)} />
                </div>

                <button type="button" className="btn orc__enviar" id="orc-enviar" disabled={etapa === 'enviando'} onClick={() => void enviar()}>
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
