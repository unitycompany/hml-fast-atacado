'use client'

import { PARCEIRAS } from '@/content/catalogo'
import { useIdioma } from '@/i18n/contexto'

/**
 * Faixa "Marcas parceiras" logo abaixo dos atalhos do topo: é a prova de
 * fornecimento que o comprador procura antes de descer para os produtos.
 * Logos correndo em loop (mouse em cima pausa); a 2ª volta é só visual.
 */
export default function Marcas() {
  const { t } = useIdioma()
  return (
    <div className="sb-marcas">
      <p className="sb-marcas__tit"><span>{t('Marcas parceiras')}</span></p>
      <div className="sb-marcas__trilho">
        <ul className="sb-marcas__fila">
          {[0, 1].flatMap((volta) =>
            PARCEIRAS.map((m) => (
              <li key={`${volta}-${m.nome}`} className={volta ? 'is-copia' : undefined} aria-hidden={volta ? true : undefined} title={m.nome}>
                <img src={m.logo} alt={volta ? '' : m.nome} width={m.l} height={m.a} loading="lazy" />
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  )
}
