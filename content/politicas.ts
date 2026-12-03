import type { Metadata } from 'next'
import type { Idioma } from '@/i18n'

/**
 * Políticas (privacidade, termos, cookies, LGPD, segurança), agora páginas
 * desta própria LP: /politicas/<pt> e /es/politicas/<es>.
 * O texto jurídico vem do site institucional (site-empresa-desenvolvimento,
 * src/app/(site)/politicas e src/app/es/politicas).
 */
export const POLITICAS = [
  {
    pt: 'privacidade', es: 'privacidad',rotulo: 'Privacidade',
    titulo: { pt: 'Política de Privacidade', es: 'Política de Privacidad' },
    descricao: {
      pt: 'Entenda como a Fast Sistemas Construtivos coleta, utiliza e protege dados pessoais no site, em conformidade com a LGPD.',
      es: 'Conoce cómo Fast Sistemas Construtivos recopila, utiliza y protege datos personales en el sitio, en conformidad con la LGPD.',
    },
  },
  {
    pt: 'termos', es: 'terminos', rotulo: 'Termos de uso',
    titulo: { pt: 'Termos de Uso', es: 'Términos de Uso' },
    descricao: {
      pt: 'Condições de uso do site da Fast Sistemas Construtivos: responsabilidades, limitações e diretrizes.',
      es: 'Condiciones de uso del sitio de Fast Sistemas Construtivos: responsabilidades, limitaciones y directrices.',
    },
  },
  {
    pt: 'cookies', es: 'cookies', rotulo: 'Cookies',
    titulo: { pt: 'Política de Cookies', es: 'Política de Cookies' },
    descricao: {
      pt: 'Saiba como usamos cookies e tecnologias similares, como você pode gerenciar preferências e quais finalidades se aplicam.',
      es: 'Conoce cómo utilizamos cookies y tecnologías similares, cómo puedes gestionar tus preferencias y qué finalidades se aplican.',
    },
  },
  {
    pt: 'lgpd', es: 'lgpd', rotulo: 'LGPD',
    titulo: { pt: 'Central LGPD', es: 'Central LGPD' },
    descricao: {
      pt: 'Central LGPD: direitos do titular, canais de atendimento e informações sobre o tratamento de dados pessoais pela Fast.',
      es: 'Central LGPD: derechos del titular, canales de atención e información sobre el tratamiento de datos personales por parte de Fast.',
    },
  },
  {
    pt: 'seguranca', es: 'seguridad', rotulo: 'Segurança',
    titulo: { pt: 'Política de Segurança', es: 'Política de Seguridad' },
    descricao: {
      pt: 'Conheça práticas e medidas de segurança adotadas para proteger informações e reduzir riscos no uso do site.',
      es: 'Conoce las prácticas y medidas de seguridad adoptadas para proteger la información y reducir riesgos en el uso del sitio.',
    },
  },
] as const

export type SlugPolitica = (typeof POLITICAS)[number]['pt']

/** /politicas/<pt> ou /es/politicas/<es> */
export function rotaPolitica(idioma: Idioma, slug: SlugPolitica): string {
  const p = POLITICAS.find((x) => x.pt === slug)!
  return idioma === 'es' ? `/es/politicas/${p.es}` : `/politicas/${p.pt}`
}

/** se o caminho é uma página de política, devolve o mesmo documento no outro idioma */
export function politicaNoOutroIdioma(caminho: string | null): string | null {
  if (!caminho) return null
  const c = caminho.replace(/\/+$/, '')
  const es = c.match(/^\/es\/politicas(?:\/([^/]+))?$/)
  if (es) {
    const p = POLITICAS.find((x) => x.es === es[1])
    return p ? rotaPolitica('pt', p.pt) : '/politicas'
  }
  const pt = c.match(/^\/politicas(?:\/([^/]+))?$/)
  if (pt) {
    const p = POLITICAS.find((x) => x.pt === pt[1])
    return p ? rotaPolitica('es', p.pt) : '/es/politicas'
  }
  return null
}

/** título, descrição, canonical e hreflang de cada política */
export function metadataPolitica(idioma: Idioma, slug: SlugPolitica): Metadata {
  const p = POLITICAS.find((x) => x.pt === slug)!
  const titulo = `${p.titulo[idioma]} | Fast Sistemas Construtivos`
  const descricao = p.descricao[idioma]
  const url = rotaPolitica(idioma, slug)
  return {
    title: titulo,
    description: descricao,
    alternates: {
      canonical: url,
      languages: { 'pt-BR': rotaPolitica('pt', slug), es: rotaPolitica('es', slug) },
    },
    openGraph: {
      type: 'article',
      locale: idioma === 'es' ? 'es_PY' : 'pt_BR',
      url,
      siteName: 'Fast Sistemas Construtivos',
      title: titulo,
      description: descricao,
    },
    twitter: { card: 'summary', title: titulo, description: descricao },
  }
}
