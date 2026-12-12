// Dirección de la plataforma Renovo (pagos, pedidos y contacto). La web se sirve desde el mismo dominio que la
// plataforma (somosrenovo.cl o pruebas.somosrenovo.cl), así que basta la ruta relativa.
// En tu computador (npm run dev) crea .env.local con: NEXT_PUBLIC_PLATAFORMA=https://somosrenovo.cl
export const PLATAFORMA = process.env.NEXT_PUBLIC_PLATAFORMA ?? "";
