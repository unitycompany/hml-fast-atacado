/**
 * Número de atendimento da Fast — o mesmo da LP de produtos, tirado do JSON-LD e
 * do /llms.txt de www.fastsistemasconstrutivos.com.br.
 */
export const WHATSAPP = '5521992882282'

/** Mensagem padrão quando o visitante não clicou num botão específico. */
export const MENSAGEM_PADRAO = 'Olá! Vi o catálogo da Fast e quero um orçamento.'

/** Link do WhatsApp com a mensagem já preenchida. */
export function wa(mensagem: string = MENSAGEM_PADRAO): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}
