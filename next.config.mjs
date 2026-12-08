/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Añade aquí los dominios externos cuando subas fotos reales de producto
    remotePatterns: []
  }
};

export default nextConfig;
