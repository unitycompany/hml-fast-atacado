import LayoutBlog from '@/components/blog/LayoutBlog'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LayoutBlog>{children}</LayoutBlog>
}
