# Web de venta de Renovo

La portada y la tienda de **somosrenovo.cl**. Es un sitio estático (Next.js) que se publica en Cloudflare. El panel, las páginas de los negocios, los pagos y los correos son de la **plataforma**, que vive en otro repositorio (`ecommerce-chile`).

## Trabajar en ella

```bash
git pull
npm install
npm run dev        # http://localhost:3000
```

Para probar el checkout y el contacto en el computador, crea `.env.local` con `NEXT_PUBLIC_PLATAFORMA=https://somosrenovo.cl`. **Los pagos que se completen son reales**: llega hasta que se abra Mercado Pago y cierra.

Antes de subir un cambio, revisa lo mismo que revisa GitHub:

```bash
npx next typegen && npx tsc --noEmit && npx eslint src && npm run build
```

## Publicar

- **Pruebas** (pruebas.somosrenovo.cl): se publica solo con cada cambio que llega a `main`.
- **Producción** (somosrenovo.cl): pestaña **Actions** → **Publicar la web** → **Run workflow** → `produccion`. Ahí mismo se vuelve a la versión anterior. Siempre con la aprobación de Matías.
- Se publica desde GitHub, no desde un computador con Windows: ahí Next nombra distinto unos archivos de precarga y dan 404.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Portada | `src/app/page.tsx` y las secciones de `src/components/` (`Hero`, `Funciones`, `Productos`, `Planes`) |
| Productos y packs | `src/components/Catalogo.tsx` |
| **Precios** (único lugar en la web) | `src/lib/precios.ts`. Si cambia uno, hay que cambiarlo también en la plataforma (`plataforma/src/tienda.ts`), que es la que cobra |
| Carrito y ahorro por pack | `src/components/Carrito.tsx`, `src/lib/packs.ts` |
| **Venta abierta o en pausa** | `VENTAS_ABIERTAS` en `src/lib/venta.ts`. La plataforma tiene su propia llave (`VENTAS_CERRADAS`): se cambian juntas |
| Preguntas frecuentes | `src/components/Preguntas.tsx` |
| Términos, envíos, cambios y privacidad | `docs/textos-legales/*.md` (única copia; se muestran tal cual) |
| Imágenes | `public/img/` en WebP, hasta 1600 px y bajo 200 KB. `compartir.jpg` es la que se ve al mandar el link |
| Cómo conversa con la plataforma | `docs/integracion-con-la-plataforma.md` |

Una **página nueva** (otra dirección) hay que avisarla antes: la plataforma debe conocerla (`RUTAS_WEB` en `plataforma/src/tienda.ts`) o se verá “no encontrado”.
