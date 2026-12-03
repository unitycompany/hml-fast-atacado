'use client'

import { useState } from 'react'
import type { Idioma } from '@/i18n'

/**
 * Formulário da Central LGPD, portado do institucional
 * (src/app/(site)/politicas/lgpd/page.tsx e src/app/es/politicas/lgpd/page.tsx):
 * mesmo webhook, mesmo payload, mesmas validações e mensagens.
 * As animações do framer-motion viraram CSS (app/politicas.css).
 */

const LGPD_WEBHOOK_URL = 'https://n8n.unitycompany.com.br/webhook/email-politica-lgpd'

const LOADING_MIN_MS = 2000

// Valores enviados ao webhook continuam em português (iguais à versão /politicas/lgpd).
const REQUEST_TYPE_LABELS: Record<string, string> = {
  acesso: 'Acesso / Confirmação de Dados',
  retificacao: 'Retificação de Dados',
  exclusao: 'Exclusão / Eliminação de Dados',
  portabilidade: 'Portabilidade de Dados',
  revogacao: 'Revogação de Consentimento / Opt-out',
  informacoes: 'Informações sobre Compartilhamento de Dados',
}

type FormState = 'idle' | 'loading' | 'success' | 'error'

const TEXTOS = {
  pt: {
    steps: [
      { title: 'Confirmação de recebimento', desc: 'Você receberá um e-mail confirmando que sua solicitação foi registrada com sucesso.' },
      { title: 'Verificação de identidade', desc: 'Para sua segurança, podemos entrar em contato para confirmar sua identidade antes de prosseguir.' },
      { title: 'Resposta em até 15 dias', desc: 'Nossa equipe analisará e responderá sua solicitação dentro do prazo legal, pelo e-mail informado.' },
    ],
    invalido: 'Preencha todos os campos corretamente (nome, e-mail e detalhes com pelo menos 10 caracteres).',
    falha: 'Não foi possível enviar sua solicitação. Tente novamente ou entre em contato pelo e-mail privacidade@fastsistemasconstrutivos.com.br.',
    nome: 'Nome completo',
    nomePh: 'Seu nome completo',
    email: 'E-mail',
    emailPh: 'seuemail@exemplo.com',
    tipo: 'Tipo de solicitação',
    opcoes: {
      acesso: 'Acesso / Confirmação',
      retificacao: 'Retificação',
      exclusao: 'Exclusão / Eliminação',
      portabilidade: 'Portabilidade',
      revogacao: 'Revogação de consentimento / Opt-out',
      informacoes: 'Informações e compartilhamentos',
    },
    detalhes: 'Detalhes da solicitação',
    detalhesPh: 'Descreva sua solicitação e, se possível, indique o e-mail/telefone que você utilizou no contato ou newsletter.',
    enviar: 'Enviar solicitação',
    prazo: <>Prazo: responderemos no prazo legal aplicável. Em regra, buscamos concluir em até<strong> 15 dias</strong>, conforme orientações usuais na legislação brasileira.</>,
    processando: 'Processando sua solicitação…',
    processandoTxt: <>Estamos validando e registrando suas informações.<br />Isso leva apenas alguns segundos.</>,
    sucesso: 'Solicitação enviada com sucesso!',
    sucessoTxt: 'Sua solicitação foi registrada e será analisada pela nossa equipe de Privacidade. Veja o que acontece agora:',
    nova: 'Enviar nova solicitação',
  },
  es: {
    steps: [
      { title: 'Confirmación de recepción', desc: 'Recibirá un correo electrónico que confirma que su solicitud fue registrada correctamente.' },
      { title: 'Verificación de identidad', desc: 'Por su seguridad, podemos comunicarnos con usted para confirmar su identidad antes de continuar.' },
      { title: 'Respuesta en hasta 15 días', desc: 'Nuestro equipo analizará y responderá su solicitud dentro del plazo legal, al correo electrónico informado.' },
    ],
    invalido: 'Complete todos los campos correctamente (nombre, correo electrónico y detalles con al menos 10 caracteres).',
    falha: 'No fue posible enviar su solicitud. Inténtelo nuevamente o comuníquese con nosotros por correo electrónico a privacidade@fastsistemasconstrutivos.com.br.',
    nome: 'Nombre completo',
    nomePh: 'Su nombre completo',
    email: 'Correo electrónico',
    emailPh: 'sucorreo@ejemplo.com',
    tipo: 'Tipo de solicitud',
    opcoes: {
      acesso: 'Acceso / Confirmación',
      retificacao: 'Rectificación',
      exclusao: 'Supresión / Eliminación',
      portabilidade: 'Portabilidad',
      revogacao: 'Revocación del consentimiento / Opt-out',
      informacoes: 'Información e intercambio de datos',
    },
    detalhes: 'Detalles de la solicitud',
    detalhesPh: 'Describa su solicitud y, si es posible, indique el correo electrónico/teléfono que utilizó en el contacto o en el boletín.',
    enviar: 'Enviar solicitud',
    prazo: <>Plazo: responderemos dentro del plazo legal aplicable. Por regla general, procuramos concluir en hasta<strong> 15 días</strong>, conforme a las orientaciones habituales de la legislación brasileña.</>,
    processando: 'Procesando su solicitud…',
    processandoTxt: <>Estamos validando y registrando su información.<br />Esto solo toma unos segundos.</>,
    sucesso: '¡Solicitud enviada correctamente!',
    sucessoTxt: 'Su solicitud fue registrada y será analizada por nuestro equipo de Privacidad. Esto es lo que sucede ahora:',
    nova: 'Enviar nueva solicitud',
  },
}

function nowBrazil(): { iso: string; br: string } {
  const now = new Date()
  const iso = now.toISOString()
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }
  const parts = new Intl.DateTimeFormat('pt-BR', options).formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const br = `${get('day')}/${get('month')}/${get('year')} - ${get('hour')}:${get('minute')}:${get('second')}`
  return { iso, br }
}

const Check = () => (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
    <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
  </svg>
)

export default function FormLgpd({ idioma }: { idioma: Idioma }) {
  const tx = TEXTOS[idioma]
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [requestType, setRequestType] = useState('acesso')
  const [message, setMessage] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const isValid = name.trim().length >= 2 && email.trim().includes('@') && message.trim().length >= 10

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (formState === 'loading') return

    if (!isValid) {
      setErrorMsg(tx.invalido)
      setFormState('error')
      return
    }

    setFormState('loading')
    setErrorMsg('')
    const startedAt = performance.now()

    const { iso, br } = nowBrazil()
    const subjectLabel = REQUEST_TYPE_LABELS[requestType] ?? requestType

    /* payload padronizado como e-mail formal (idêntico ao do institucional) */
    const payload = {
      assunto: `Solicitação LGPD — ${subjectLabel}`,
      nome: name.trim(),
      email: email.trim(),
      tipo_solicitacao: subjectLabel,
      mensagem: message.trim(),
      email_formatado: [
        `Assunto: Solicitação LGPD — ${subjectLabel}`,
        ``,
        `Prezada equipe de Privacidade,`,
        ``,
        `Venho por meio deste canal exercer meu direito como titular de dados pessoais, conforme previsto na Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).`,
        ``,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `DADOS DO SOLICITANTE`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `Nome completo: ${name.trim()}`,
        `E-mail: ${email.trim()}`,
        ``,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `TIPO DE SOLICITAÇÃO`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `${subjectLabel}`,
        ``,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `DETALHES DA SOLICITAÇÃO`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `${message.trim()}`,
        ``,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        `Aguardo retorno dentro do prazo legal.`,
        ``,
        `Atenciosamente,`,
        `${name.trim()}`,
        `${email.trim()}`,
      ].join('\n'),
      site: 'fastsistemasconstrutivos.com.br',
      pagina: typeof window !== 'undefined' ? window.location.href : '',
      enviado_em_iso: iso,
      enviado_em_br: br,
    }

    try {
      const res = await fetch(LGPD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`Erro ${res.status}`)

      /* tempo mínimo de loading para o feedback visual */
      const remaining = Math.max(0, LOADING_MIN_MS - (performance.now() - startedAt))
      if (remaining > 0) await new Promise((r) => setTimeout(r, remaining))

      setFormState('success')
      setName('')
      setEmail('')
      setRequestType('acesso')
      setMessage('')
    } catch {
      setErrorMsg(tx.falha)
      setFormState('error')
    }
  }

  if (formState === 'loading') {
    return (
      <div className="lgpd-fb" role="status" aria-live="polite" key="loading">
        <div className="lgpd-fb__icon" aria-hidden="true"><span className="lgpd-fb__spinner" /></div>
        <p className="lgpd-fb__title">{tx.processando}</p>
        <p className="lgpd-fb__text">{tx.processandoTxt}</p>
      </div>
    )
  }

  if (formState === 'success') {
    return (
      <div className="lgpd-fb" role="status" aria-live="polite" key="success">
        <div className="lgpd-fb__icon lgpd-fb__icon--ok" aria-hidden="true"><Check /></div>
        <p className="lgpd-fb__title">{tx.sucesso}</p>
        <p className="lgpd-fb__text">{tx.sucessoTxt}</p>
        <div className="lgpd-fb__steps">
          {tx.steps.map((step, i) => {
            const isDone = i === 0
            return (
              <div key={i} className={`lgpd-fb__step${isDone ? '' : ' is-pending'}`} style={{ animationDelay: `${0.35 + i * 0.28}s` }}>
                <span className={`lgpd-fb__dot${isDone ? ' is-reached' : ''}`}>
                  {isDone ? <Check /> : <span className="lgpd-fb__dot-spinner" />}
                </span>
                <div>
                  <p className="lgpd-fb__step-title">{step.title}</p>
                  <p className="lgpd-fb__step-desc">{step.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div className="lgpd-fb__actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setFormState('idle')}>{tx.nova}</button>
        </div>
      </div>
    )
  }

  return (
    <form className="policy-form" onSubmit={handleSubmit} noValidate key="form">
      <div className="field">
        <label htmlFor="lgpd-name">{tx.nome}</label>
        <input id="lgpd-name" name="name" type="text" autoComplete="name" placeholder={tx.nomePh} required value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="lgpd-email">{tx.email}</label>
        <input id="lgpd-email" name="email" type="email" autoComplete="email" placeholder={tx.emailPh} required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="lgpd-type">{tx.tipo}</label>
        <select id="lgpd-type" name="requestType" value={requestType} onChange={(e) => setRequestType(e.target.value)} required>
          {Object.entries(tx.opcoes).map(([v, r]) => <option key={v} value={v}>{r}</option>)}
        </select>
      </div>

      <div className="field">
        <label htmlFor="lgpd-message">{tx.detalhes}</label>
        <textarea id="lgpd-message" name="message" placeholder={tx.detalhesPh} required value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      {formState === 'error' && errorMsg && <p className="policy-form__erro" role="alert">{errorMsg}</p>}

      <div className="actions">
        <button type="submit" className="btn">{tx.enviar}</button>
        <p className="hint">{tx.prazo}</p>
      </div>
    </form>
  )
}
