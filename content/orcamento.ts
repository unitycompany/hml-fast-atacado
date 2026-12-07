/**
 * Pedido de cotação do atacado.
 *
 * O atacado não tem um número fixo de WhatsApp: o lead vira um card no CRM e
 * o time de atacado é quem entra em contato. Por isso todo botão de cotação
 * aponta para `#orcamento` e o componente Orcamento abre o formulário.
 *
 * O link carrega o contexto do clique (`c`) e, nos cartões de produto, o
 * produto (`p`), que já entra preenchido na lista de materiais.
 */
export const ANCORA_ORCAMENTO = '#orcamento'

export function orcamento(contexto?: string, produto?: string): string {
  const q = new URLSearchParams()
  if (contexto) q.set('c', contexto)
  if (produto) q.set('p', produto)
  const s = q.toString()
  return s ? `${ANCORA_ORCAMENTO}?${s}` : ANCORA_ORCAMENTO
}

/** Motivos da compra, na ordem em que aparecem no formulário. */
export const MOTIVOS = ['Obra própria', 'Obra de cliente (construtora ou instalador)', 'Revenda', 'Outro'] as const
