import { ES } from './es'

/**
 * Idiomas da página. Os textos ficam em português no código; em espanhol,
 * cada texto é trocado pelo do dicionário (i18n/es/*.ts), com a frase em
 * português como chave — o mesmo esquema do site institucional (t("...")).
 * Texto sem tradução continua em português e avisa no console em dev.
 */
export type Idioma = 'pt' | 'es'

export function traduzir(idioma: Idioma, pt: string): string {
  if (idioma === 'pt' || !pt) return pt
  const es = ES[pt]
  if (es === undefined && process.env.NODE_ENV !== 'production') console.warn('[i18n] sem tradução:', JSON.stringify(pt))
  return es ?? pt
}

export const tradutor = (idioma: Idioma) => (pt: string) => traduzir(idioma, pt)

/** caminho da mesma página no outro idioma */
export const ROTA: Record<Idioma, string> = { pt: '/', es: '/es' }
