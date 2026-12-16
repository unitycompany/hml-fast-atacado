/* CMS FAST: banner, artigos do blog e ID do GTM vêm do painel do CMS.

   Variáveis (Vercel → Settings → Environment Variables):
   - CMS_API_URL            https://cms-fast-api.vercel.app
   - CMS_SITE_DOMAIN        atacado.fastsistemasconstrutivos.com.br
   - CMS_REVALIDATE_SECRET  o mesmo valor da API do CMS (usado em app/api/cms-revalidate)

   As buscas rodam no servidor, ficam em cache por 60 s e são limpas na hora pelo aviso
   de publicação do CMS. Se o CMS estiver fora do ar ou sem as variáveis, tudo devolve
   null / [] e o site usa o conteúdo fixo do código: o site nunca quebra por causa do CMS. */

const API = (process.env.CMS_API_URL ?? '').replace(/\/$/, '')
const DOMINIO = process.env.CMS_SITE_DOMAIN ?? ''
export const CMS_TAG = 'cms'
const TEMPO_LIMITE_MS = 5000

export function urlDoContadorCms() {
  return API && DOMINIO ? `${API}/public/sites/${DOMINIO}/visit` : ''
}

export type CmsBanner = { title: string; description: string; alt_text: string; image_url: string | null }
export type CmsSite = {
  name: string
  domain: string
  company: string
  banner: CmsBanner | null
  tracking: { google_tag: string; meta_pixel: string }
}
export type CmsArtigoResumo = { title: string; slug: string; summary: string; published_at: string; updated_at: string }
// body_html: texto formatado, já limpo pela API do CMS (só p, h2, h3, listas, citação, link, negrito...).
export type CmsArtigo = CmsArtigoResumo & { body: string; body_html?: string }
export type CmsPagina = import('@/content/editavel').CmsPagina

async function buscar<T>(caminho: string): Promise<T | null> {
  if (!API || !DOMINIO) return null
  try {
    const resposta = await fetch(`${API}/public/sites/${DOMINIO}${caminho}`, {
      next: { revalidate: 60, tags: [CMS_TAG] },
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    })
    if (!resposta.ok) {
      if (resposta.status !== 404) console.error(`[cms] ${resposta.status} em ${caminho}`)
      return null
    }
    return (await resposta.json()) as T
  } catch (erro) {
    console.error(`[cms] sem resposta em ${caminho}:`, erro)
    return null
  }
}

/** Nome, banner e IDs de rastreamento cadastrados no CMS. */
/** Título e descrição por página definidos no CMS (Marketing → SEO): {"/blog": {title, description}}. */
export function seoDoCms() {
  return buscar<Record<string, { title: string; description: string }>>('/seo')
}

export function siteDoCms() {
  return buscar<CmsSite>('')
}

/** Conteúdo da página alterado no CMS ({ pt, es }); campos ausentes ficam com o valor do código. */
export function paginaDoCms() {
  return buscar<CmsPagina>('/page')
}

/** Artigos publicados, do mais novo para o mais antigo. */
export async function artigosDoCms(limite = 50) {
  return (await buscar<CmsArtigoResumo[]>(`/articles?limit=${limite}`)) ?? []
}

/** Um artigo publicado, ou null (a página responde 404). */
export function artigoDoCms(slug: string) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return Promise.resolve(null)
  return buscar<CmsArtigo>(`/articles/${slug}`)
}
