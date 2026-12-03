'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { MENSAGEM_PADRAO, WHATSAPP } from '@/content/whatsapp'
import { useIdioma } from '@/i18n/contexto'
import { IconeWhatsApp } from './ui'

const PREFIXO = `https://wa.me/${WHATSAPP}`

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

/* PENDENTE — integração do n8n.
   O Pedro sobe o webhook depois. Quando subir, é só dar corpo a esta função:

     fetch(URL_DO_WEBHOOK, {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       keepalive: true,
       body: JSON.stringify(lead),
     }).catch(() => {})

   A conversa do WhatsApp abre ANTES daqui: o lead nunca fica preso esperando a
   rede, e falha de webhook não trava o visitante. */
function enviarLead(lead: Record<string, unknown>) {
  console.debug('[lead] pronto para o n8n:', lead)
}

/**
 * Botão flutuante do WhatsApp + formulário de lead.
 * O modal fica sempre na árvore com `hidden`, igual à versão estática, para os
 * dois lados renderizarem o mesmo DOM.
 */
export default function Orcamento() {
  const { t, wa } = useIdioma()
  const [aberto, setAberto] = useState(false)
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erros, setErros] = useState<{ nome?: string; telefone?: string }>({})
  const [link, setLink] = useState<string | null>(null)

  const mensagem = useRef(t(MENSAGEM_PADRAO))
  const origem = useRef('')
  const voltarPara = useRef<HTMLElement | null>(null)
  const campoNome = useRef<HTMLInputElement>(null)
  const campoTelefone = useRef<HTMLInputElement>(null)

  const fechar = useCallback(() => {
    setAberto(false)
    setErros({})
    setLink(null)
    voltarPara.current?.focus()
  }, [])

  // Intercepta todo link do WhatsApp: CTA, menu e botão flutuante passam pelo formulário.
  // Sem JS o href continua indo direto para a conversa — por isso a captura fica aqui.
  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const alvo = (e.target as HTMLElement | null)?.closest?.('a')
      if (!alvo || !alvo.href.startsWith(PREFIXO)) return
      e.preventDefault()
      try {
        mensagem.current = new URL(alvo.href).searchParams.get('text') || mensagem.current
      } catch {
        /* href malformado: segue a mensagem padrão */
      }
      origem.current = alvo.getAttribute('aria-label') || alvo.textContent?.trim() || ''
      voltarPara.current = alvo
      setErros({})
      setLink(null)
      setAberto(true)
    }
    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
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

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const limpo = nome.trim()
    const digitos = telefone.replace(/\D/g, '')
    const achados: { nome?: string; telefone?: string } = {}
    if (limpo.length < 2) achados.nome = t('Preencha o seu nome.')
    if (!digitos) achados.telefone = t('Preencha o seu telefone.')
    else if (digitos.length < 10) achados.telefone = t('Telefone incompleto: escreva com o DDD.')
    if (achados.nome || achados.telefone) {
      setErros(achados)
      ;(achados.nome ? campoNome.current : campoTelefone.current)?.focus()
      return
    }
    setErros({})

    // o telefone vai só para o CRM: na conversa o WhatsApp já mostra o número de quem escreve
    const texto = `${mensagem.current}\n\n${t('Meu nome é {nome}.').replace('{nome}', limpo)}`
    const url = `${PREFIXO}?text=${encodeURIComponent(texto)}`
    // abre antes de qualquer trabalho assíncrono: depois o navegador já não trata como clique
    const aba = window.open(url, '_blank', 'noopener')

    enviarLead({
      nome: limpo,
      telefone,
      telefoneDigitos: digitos,
      mensagem: mensagem.current,
      origem: origem.current,
      pagina: window.location.href,
      referrer: document.referrer || null,
      ...campanha(),
    })

    if (!aba) {
      setLink(url) // pop-up bloqueado: o visitante usa o link que aparece na tela
      return
    }
    fechar()
    setNome('')
    setTelefone('')
  }

  return (
    <>
      <a
        className="wa-float"
        href={wa()}
        target="_blank"
        rel="noopener"
        aria-label={t('Falar com a Fast no WhatsApp')}
      >
        <IconeWhatsApp />
      </a>

      <div className="orc" id="orc" hidden={!aberto} onClick={(e) => e.target === e.currentTarget && fechar()}>
        <div className="orc__card" role="dialog" aria-modal="true" aria-labelledby="orc-titulo">
          <button type="button" className="orc__x" id="orc-fechar" aria-label={t('Fechar')} onClick={fechar}>
            <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" /></svg>
          </button>
          <h2 id="orc-titulo">{t('Pedir orçamento')}</h2>
          <p className="orc__sub">{t('Deixe o seu nome e telefone para falar com a equipe da Fast no WhatsApp.')}</p>

          {/* id fixo: é por ele que o GTM e o n8n identificam este formulário */}
          <form id="contactForm" name="contactForm" onSubmit={enviar} noValidate>
            <div className={`orc__campo${erros.nome ? ' is-erro' : ''}`} id="campo-nome">
              <label htmlFor="orc-nome">
                {t('Nome')} <span className="orc__req" aria-hidden="true">*</span>
              </label>
              <input
                id="orc-nome" name="nome" ref={campoNome} value={nome}
                onChange={(e) => { setNome(e.target.value); if (erros.nome) setErros((a) => ({ ...a, nome: undefined })) }}
                type="text" autoComplete="name" placeholder={t('Como podemos te chamar?')} required
                aria-invalid={erros.nome ? true : undefined}
                aria-describedby={erros.nome ? 'orc-nome-erro' : undefined}
              />
              <p className="orc__erro" id="orc-nome-erro" role="alert" hidden={!erros.nome}>{erros.nome}</p>
            </div>
            <div className={`orc__campo${erros.telefone ? ' is-erro' : ''}`} id="campo-tel">
              <label htmlFor="orc-tel">
                {t('Telefone com DDD')} <span className="orc__req" aria-hidden="true">*</span>
              </label>
              <input
                id="orc-tel" name="telefone" ref={campoTelefone} value={telefone}
                onChange={(e) => { setTelefone(mascara(e.target.value)); if (erros.telefone) setErros((a) => ({ ...a, telefone: undefined })) }}
                type="tel" inputMode="numeric" autoComplete="tel" placeholder={t('(21) 99288-2282')} required
                aria-invalid={erros.telefone ? true : undefined}
                aria-describedby={erros.telefone ? 'orc-tel-erro' : undefined}
              />
              <p className="orc__erro" id="orc-tel-erro" role="alert" hidden={!erros.telefone}>{erros.telefone}</p>
            </div>

            <button type="submit" className="btn orc__enviar" id="orc-enviar">
              <IconeWhatsApp />
              <span>{t('Continuar no WhatsApp')}</span>
            </button>

            <p className="orc__ajuda" id="orc-ajuda" hidden={!link}>
              {t('O WhatsApp não abriu?')}{' '}
              <a id="orc-link" href={link ?? '#'} target="_blank" rel="noopener">{t('Abrir a conversa')}</a>.
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
