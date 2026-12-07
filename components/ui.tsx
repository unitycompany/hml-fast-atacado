'use client'

import { slugProduto, type Grupo, type Produto } from '@/content/catalogo'
import { orcamento } from '@/content/orcamento'
import { useIdioma } from '@/i18n/contexto'

/* ============ Ícones ============ */

/** Prancheta com lista: pedido de cotação. */
export function IconeOrcamento() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z" />
      <path d="M16 5h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2" />
      <path d="M9 11h6M9 15h4" />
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
  /* Mesmo destino para a foto e para o botão: os dois apontam para #orcamento
     e o Orcamento abre o formulário com o produto já na lista de materiais. */
  const { t } = useIdioma()
  const nome = t(produto.nome)
  const pedido = orcamento(`Cartão de produto: ${produto.nome}`, nome)

  return (
    <article className="dw-card" id={slugProduto(produto.nome)}>
      {produto.img ? (
        <a
          className="dw-card__img"
          href={pedido}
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
        <a className="btn btn--sm" href={pedido}>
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
