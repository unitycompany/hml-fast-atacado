/**
 * Dicionário português → espanhol, dividido por parte da página.
 * Chave = texto exato em português que está no código.
 */
import comum from './comum'
import header from './header'
import hero from './hero'
import produtos from './produtos'
import catalogo from './catalogo'
import comoComprar from './como-comprar'
import sobre from './sobre'
import cds from './cds'
import contato from './contato'
import rodape from './rodape'
import cookies from './cookies'

export const ES: Record<string, string> = {
  ...comum, ...header, ...hero, ...produtos, ...catalogo, ...comoComprar, ...sobre, ...cds, ...contato, ...rodape, ...cookies,
}
