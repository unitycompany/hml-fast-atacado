import { redirect } from 'next/navigation'

/* /es/politicas abre la primera política */
export default function Page() {
  redirect('/es/politicas/privacidad')
}
