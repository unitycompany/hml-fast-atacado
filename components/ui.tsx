'use client'

import { slugProduto, type Grupo, type Produto } from '@/content/catalogo'
import { orcamento } from '@/content/orcamento'
import { useIdioma } from '@/i18n/contexto'
import { Chevron, Local, Orcamento, Seta } from './icones'

/* ============ Ícones ============ */

/** Prancheta com lista: pedido de cotação. */
export function IconeOrcamento() {
  return <Orcamento />
}

export function IconeSeta() {
  return <Chevron />
}

export function IconeSetaLonga() {
  return <Seta />
}

export function IconePin() {
  return <Local />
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
          aria-label={t('Adicionar {produto} ao pedido').replace('{produto}', nome)}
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
          {t('Adicionar ao pedido')}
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
