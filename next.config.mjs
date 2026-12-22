/**
 * `npm run build` genera la app normal de Next.
 * `npm run export` genera un sitio estático en /out, listo para GitHub Pages.
 */
const estatico = process.env.NEXT_OUTPUT === "export";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(estatico ? { output: "export", trailingSlash: true } : {}),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  reactStrictMode: true,
};

export default nextConfig;
