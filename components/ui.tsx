'use client'

import { slugProduto, type Grupo, type Produto } from '@/content/catalogo'
import { wa } from '@/content/whatsapp'
import { useIdioma } from '@/i18n/contexto'

/* ============ Ícones ============ */

export function IconeWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

export function IconeSeta() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
    </svg>
  )
}

export function IconeSetaLonga() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
    </svg>
  )
}

export function IconePin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

/* ============ Blocos ============ */

export function SecHead({
  eyebrow,
  titulo,
  lead,
}: {
  eyebrow: string
  titulo: string
  lead: string
}) {
  return (
    <div className="sec-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2">{titulo}</h2>
      </div>
      <p className="lead">{lead}</p>
    </div>
  )
}

export function CardProduto({ produto, tagDeMarca }: { produto: Produto; tagDeMarca?: boolean }) {
  /* Mesmo destino para a foto e para o botão: o Orcamento intercepta qualquer
     <a> cujo href aponte para o wa.me e abre o formulário antes da conversa,
     então a foto entra no mesmo fluxo sem código extra — e sem JS os dois
     continuam levando direto para o WhatsApp. */
  const { t } = useIdioma()
  const nome = t(produto.nome)
  // mensagem montada já traduzida (o `wa` do hook não acha chave com o nome dentro)
  const pedido = wa(t('Quero um orçamento de {produto}.').replace('{produto}', nome))

  return (
    <article className="dw-card" id={slugProduto(produto.nome)}>
      {produto.img ? (
        <a
          className="dw-card__img"
          href={pedido}
          target="_blank"
          rel="noopener"
          aria-label={t('Pedir orçamento de {produto}').replace('{produto}', nome)}
        >
          <img
            src={produto.img}
            alt={produto.alt ? t(produto.alt) : nome}
            width={produto.largura}
            height={produto.altura}
            loading="lazy"
          />
        </a>
      ) : (
        <div className="dw-card__img dw-card__img--vazio" aria-hidden="true" />
      )}
      <div className="dw-card__body">
        <span className={tagDeMarca ? 'dw-card__tag dw-card__tag--marca' : 'dw-card__tag'}>{t(produto.tag)}</span>
        <h4>{nome}</h4>
        <p>{t(produto.descricao)}</p>
        {produto.medidas ? <div className="dw-card__meta">{t(produto.medidas)}</div> : null}
        <a className="btn btn--sm" href={pedido} target="_blank" rel="noopener">
          {t('Pedir orçamento')}
        </a>
      </div>
    </article>
  )
}

export function GrupoProdutos({ grupo }: { grupo: Grupo }) {
  const { t } = useIdioma()
  return (
    <div className="dw-group" id={grupo.id}>
      <div className="subhead">
        <h3>{t(grupo.titulo)}</h3>
        <p>{t(grupo.apoio)}</p>
      </div>
      <div className={grupo.seis ? 'dw-cards dw-cards--6' : 'dw-cards'}>
        {grupo.produtos.map((p) => (
          <CardProduto key={p.nome} produto={p} tagDeMarca={grupo.tagDeMarca} />
        ))}
      </div>
    </div>
  )
}

export function Tabela({
  variante,
  cabecalho,
  linhas,
}: {
  variante?: 'dark'
  cabecalho: string[]
  linhas: string[][]
}) {
  return (
    <table className={variante ? `tbl tbl--${variante}` : 'tbl'}>
      <thead>
        <tr>
          {cabecalho.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {linhas.map((linha) => (
          <tr key={linha.join('|')}>
            {linha.map((celula, i) => (
              <td key={i}>{celula}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
