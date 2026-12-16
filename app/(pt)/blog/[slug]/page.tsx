import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { artigoDoCms } from '@/lib/cms'
import { dataDoArtigo } from '@/components/blog/LayoutBlog'
import { comSeoDoCms } from '@/lib/seo-cms'

/* Um artigo do CMS FAST. O texto vem simples: parágrafos separados por linha em branco. */
export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return comSeoDoCms(`/blog/${slug}`, metadataDoArtigo(slug))
}

async function metadataDoArtigo(slug: string): Promise<Metadata> {
  const artigo = await artigoDoCms(slug)
  if (!artigo) return {}
  return {
    title: `${artigo.title} | Fast Atacado`,
    description: artigo.summary,
    alternates: { canonical: `/blog/${artigo.slug}` },
    openGraph: { type: 'article', title: artigo.title, description: artigo.summary, url: `/blog/${artigo.slug}`, publishedTime: artigo.published_at },
  }
}

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params
  const artigo = await artigoDoCms(slug)
  if (!artigo) notFound()
  return (
    <article>
      <Link className="artigo__voltar" href="/blog">← Todos os artigos</Link>
      <time className="blog-data" dateTime={artigo.published_at}>{dataDoArtigo(artigo.published_at)}</time>
      <h1 className="blog__titulo">{artigo.title}</h1>
      {artigo.body_html
        // HTML limpo pela API do CMS: só as marcações do editor de artigos.
        ? <div className="artigo__texto" dangerouslySetInnerHTML={{ __html: artigo.body_html }} />
        : <div className="artigo__texto">
          {artigo.body.split(/\n\s*\n/).map((paragrafo, i) => (
            <p key={i}>{paragrafo.trim()}</p>
          ))}
        </div>}
    </article>
  )
}
