import { Raiz, metadataEs } from '../../_raiz'

export const metadata = metadataEs

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Raiz idioma="es">{children}</Raiz>
}
