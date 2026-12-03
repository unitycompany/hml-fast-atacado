/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // As fotos do catálogo são pequenas (95–498 px) e já vão como <img> puro em
  // components/ui.tsx, então o otimizador do next/image não está em jogo aqui.
  // Para publicar como site estático: `output: 'export'` e `npm run build`.
}

export default nextConfig
