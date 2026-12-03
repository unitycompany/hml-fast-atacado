import { redirect } from 'next/navigation'

/* /politicas abre a primeira política */
export default function Page() {
  redirect('/politicas/privacidade')
}
