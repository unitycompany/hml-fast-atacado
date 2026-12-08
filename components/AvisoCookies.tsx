'use client'

import { useEffect, useState } from 'react'
import { traduzir, type Idioma } from '@/i18n'
import { CONSENT_STORAGE_KEY, loadGTM, updateConsent } from '@/lib/gtm'

/**
 * Aviso de cookies (LGPD), no layout raiz: aparece em qualquer página até o visitante escolher.
 * Aceitar → Consent Mode "granted" + baixa o GTM. Recusar → GTM não carrega.
 * Mesmas chaves e regras do institucional (a recusa é lembrada por ~6 meses).
 * O consentimento padrão "denied" e o GTM de quem já aceitou ficam no <head> (lib/gtm.ts).
 */
const REJECT_AT_KEY = 'cookie_consent_rejected_at'
const REJECT_TTL_MS = 6 * 30 * 24 * 60 * 60 * 1000

function escolhaSalva(): 'accepted' | 'rejected' | null {
  try {
    const v = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (v === 'accepted') return 'accepted'
    if (v === 'rejected') {
      const em = Number(localStorage.getItem(REJECT_AT_KEY) || 0)
      if (em && Date.now() - em < REJECT_TTL_MS) return 'rejected'
      localStorage.removeItem(CONSENT_STORAGE_KEY)
      localStorage.removeItem(REJECT_AT_KEY)
    }
    if (sessionStorage.getItem(CONSENT_STORAGE_KEY) === 'rejected') return 'rejected'
  } catch {
    /* navegação privada */
  }
  return null
}

export default function AvisoCookies({ idioma }: { idioma: Idioma }) {
  const [aberto, setAberto] = useState(false)
  const t = (pt: string) => traduzir(idioma, pt)

  useEffect(() => {
    const salva = escolhaSalva()
    if (salva === 'accepted') loadGTM() // garantia: não faz nada se o <head> já carregou
    else if (salva === null) setAberto(true)
  }, [])

  function escolher(escolha: 'accepted' | 'rejected') {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, escolha)
      if (escolha === 'rejected') localStorage.setItem(REJECT_AT_KEY, String(Date.now()))
      else localStorage.removeItem(REJECT_AT_KEY)
    } catch {
      try { sessionStorage.setItem(CONSENT_STORAGE_KEY, escolha) } catch { /* sem armazenamento */ }
    }
    if (escolha === 'accepted') {
      updateConsent('granted') // antes do gtm.js: as tags já nascem com consentimento
      loadGTM()
    } else {
      updateConsent('denied')
    }
    setAberto(false)
  }

  if (!aberto) return null

  return (
    <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-titulo" aria-describedby="ck-texto">
      <h2 id="ck-titulo">{t('Este site usa cookies')}</h2>
      <p id="ck-texto">
        {t('Usamos cookies para medir o acesso e melhorar a sua experiência. Você pode aceitar ou recusar os cookies não essenciais.')}{' '}
        <a href={idioma === 'es' ? '/es/politicas/cookies' : '/politicas/cookies'}>{t('Política de Cookies')}</a>
      </p>
      <div className="ck__acoes">
        <button type="button" className="btn btn--sm" onClick={() => escolher('accepted')}>{t('Aceitar')}</button>
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => escolher('rejected')}>{t('Recusar')}</button>
      </div>
    </div>
  )
}
