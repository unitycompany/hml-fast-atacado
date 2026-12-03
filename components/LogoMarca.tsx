import type { Parceira } from '@/content/catalogo'

/**
 * Logo de marca parceira para as colunas e a faixa que rolam no topo.
 * Quem tem seção nesta página vira link. `copia` = segunda volta da faixa
 * (só visual: fora do teclado e do leitor de tela).
 */
export default function LogoMarca({ p, copia }: { p: Parceira; copia?: boolean }) {
  const img = p.logo ? (
    <img src={p.logo} alt={copia ? '' : p.nome} width={p.l} height={p.a} loading="lazy" draggable={false} />
  ) : (
    <span className="logo-marca__nome">{p.nome}</span>
  )
  return p.href ? (
    <a className="logo-marca" href={p.href} title={p.nome} aria-hidden={copia || undefined} tabIndex={copia ? -1 : undefined}>
      {img}
    </a>
  ) : (
    <span className="logo-marca" title={p.nome} aria-hidden={copia || undefined}>
      {img}
    </span>
  )
}
