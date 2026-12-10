import { CAMPOS } from '@/content/editavel'

/** Lista de campos editáveis que o CMS FAST lê ao clicar em "Atualizar campos do site".
    Os valores padrão são o conteúdo atual do código; não há nada sigiloso aqui. */
export const dynamic = 'force-static'

export function GET() {
  return Response.json(CAMPOS)
}
