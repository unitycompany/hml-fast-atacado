import LayoutPoliticas from '@/components/politicas/LayoutPoliticas'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LayoutPoliticas idioma="es">{children}</LayoutPoliticas>
}
