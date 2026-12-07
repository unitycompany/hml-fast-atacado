'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useIdioma } from '@/i18n/contexto'
import { POLITICAS, rotaPolitica, type SlugPolitica } from '@/content/politicas'
import { Cookies, Lgpd, Privacidade, Seguranca, Termos } from '../icones'

/* ícones Phosphor (regular), os mesmos do menu lateral do institucional (PolicySidebar.tsx) */
const ICONES: Record<SlugPolitica, () => React.JSX.Element> = {
  privacidade: Privacidade,
  termos: Termos,
  cookies: Cookies,
  lgpd: Lgpd,
  seguranca: Seguranca,
}

/* rótulos do menu lateral do institucional (PolicySidebar.tsx + politicas/es.ts) */
const ROTULOS: Record<SlugPolitica, { pt: string; es: string }> = {
  privacidade: { pt: 'Política de Privacidade', es: 'Política de Privacidad' },
  termos: { pt: 'Termos de Uso', es: 'Términos de Uso' },
  cookies: { pt: 'Política de Cookies', es: 'Política de Cookies' },
  lgpd: { pt: 'LGPD', es: 'LGPD' },
  seguranca: { pt: 'Segurança', es: 'Seguridad' },
}

const TITULO = { pt: 'Acesse nossas políticas', es: 'Consulta nuestras políticas' }
const ROTULO_NAV = { pt: 'Menu de políticas', es: 'Menú de políticas' }

export default function MenuPoliticas() {
  const { idioma } = useIdioma()
  const caminho = (usePathname() ?? '').replace(/\/+$/, '')

  return (
    <nav className="pol-menu" aria-label={ROTULO_NAV[idioma]}>
      <h2 className="pol-menu__titulo">{TITULO[idioma]}</h2>
      <ul className="pol-menu__lista">
        {POLITICAS.map((p) => {
          const href = rotaPolitica(idioma, p.pt)
          const ativo = caminho === href
          return (
            <li key={p.pt}>
              <Link href={href} className={ativo ? 'pol-menu__link is-ativo' : 'pol-menu__link'} aria-current={ativo ? 'page' : undefined}>
                <span className="pol-menu__ic" aria-hidden="true">
                  {(() => { const I = ICONES[p.pt]; return <I /> })()}
                </span>
                {ROTULOS[p.pt][idioma]}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
