import type { Metadata } from 'next'
import Link from 'next/link'
import { artigosDoCms } from '@/lib/cms'
import { dataDoArtigo } from '@/components/blog/LayoutBlog'
import { comSeoDoCms } from '@/lib/seo-cms'

/* Lista do blog: artigos publicados no CMS FAST, do mais novo para o mais antigo. */
export const revalidate = 60

const metadata: Metadata = {
  title: 'Blog | Fast Atacado',
  description: 'Artigos da Fast Atacado sobre drywall, steel frame e construção a seco.',
  alternates: { canonical: '/blog' },
}

export default async function BlogPage() {
  const artigos = await artigosDoCms()
  return (
    <>
      <h1 className="blog__titulo">Blog</h1>
      <p className="blog__apoio">Drywall, steel frame e construção a seco, para quem compra no atacado.</p>
      {artigos.length === 0 ? (
        <p className="blog__vazio">Nenhum artigo publicado ainda.</p>
      ) : (
        <ul className="blog-lista">
          {artigos.map((artigo) => (
            <li className="blog-item" key={artigo.slug}>
              <Link href={`/blog/${artigo.slug}`}>
                <time className="blog-data" dateTime={artigo.published_at}>{dataDoArtigo(artigo.published_at)}</time>
                <h2>{artigo.title}</h2>
                <p>{artigo.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export function generateMetadata() {
  return comSeoDoCms('/blog', metadata)
}
