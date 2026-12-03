import { Raiz, metadataPt } from '../_raiz'

export const metadata = metadataPt

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Raiz idioma="pt">{children}</Raiz>
}
