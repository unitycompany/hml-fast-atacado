/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 404 única (app/global-not-found.tsx): o site tem dois layouts raiz (pt e es), e sem isso
  // a 404 sairia sem layout — sem o GTM e sem o aviso de cookies.
  experimental: { globalNotFound: true },
  // As fotos do catálogo são pequenas (95–498 px) e já vão como <img> puro em
  // components/ui.tsx, então o otimizador do next/image não está em jogo aqui.
  // Para publicar como site estático: `output: 'export'` e `npm run build`.
}

export default nextConfig
