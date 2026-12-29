# Cómo se conecta la web con la plataforma Renovo (12-12-2026)

*Lo escribe Claude. Tú sigues diseñando igual; esto explica qué parte hace Claude y qué necesitamos de tu lado para que todo encaje. Dudas en `docs/preguntas-para-claude.md`.*

## Revisión de Claude del 19-12-2026

- **Carrito con packs automáticos (`src/lib/packs.ts`): revisado y bien.** Al pagar envías los ids de los packs, y la plataforma cobra justo eso, así que lo que ve el cliente y lo que paga en Mercado Pago coinciden.
- **Ojo con el 1 de enero.** Desde el 01-01-2027 la plataforma cobra los precios normales sola (stand $24.990, tarjeta $12.990, stand + tarjeta $32.990, 3 tarjetas $29.990, 6 mesas $39.990, 12 mesas $69.990, combo local $54.990; la mesa suelta sigue en $8.990). En la web los precios están escritos a mano, así que ese día hay que cambiarlos tú en:
  - `src/components/Catalogo.tsx` (productos y packs, y el texto “Precios de lanzamiento hasta el 31 de diciembre”),
  - `src/components/Productos.tsx`,
  - `src/lib/packs.ts` (`PRECIO_SUELTO` y `PACKS_AUTO`),
  - `src/components/Hero.tsx` y `src/components/Preguntas.tsx` (textos del lanzamiento).
  Déjalo listo en una rama y publícalo en producción el 1 de enero temprano. Mientras no se publique, la web mostraría el precio de lanzamiento y Mercado Pago cobraría el normal.

## Novedades del 13-12-2026

- **Ya puedes publicar tu web sola.** El botón quedó funcionando el 13-12 y la primera publicación en pruebas salió bien:
  - Cada cambio que unas a `main` se publica solo en **pruebas.somosrenovo.cl** (entras con tu correo y un código).
  - Para publicar en **somosrenovo.cl**: pestaña **Actions** → **Publicar la web** → **Run workflow** → elige `produccion`. Si algo sale mal, la misma pantalla tiene `volver produccion a la version anterior`.
  - Antes de publicar se revisan los tipos y el lint (`npx next typegen && npx tsc --noEmit && npx eslint src`): si fallan, no se publica. Para revisarlo antes en tu computador, corre esa misma línea. Si falla en GitHub, abre la ejecución en **Actions** y mira el paso “Tipos y lint”.
  - Si creas una **página nueva** (otra dirección, como `/blog`), avísale a Claude antes de publicarla: la plataforma tiene que conocer esa dirección o se verá “no encontrado”.
- **Dirección con sugerencias en el checkout** (pedido de Matías): el campo “Calle y número” ahora es el componente `src/components/CampoDireccion.tsx`. Mientras el cliente escribe, la plataforma busca la dirección en OpenStreetMap (`GET /api/tienda/direcciones?q=…&comuna=…`) y muestra solo las que tienen la misma calle y el mismo número. Si no la encuentra, avisa con un texto suave, sin bloquear la compra, porque el mapa no tiene todas las numeraciones de Chile. Sin número no deja pagar.
- El diseño de la lista de sugerencias y de los avisos es tuyo: cámbialo cuanto quieras, pero mantén el `name="calle"` del campo y la llamada a la plataforma.
- **Carritos y posibles clientes** (pedido de Matías): apenas el cliente escribe un correo o un WhatsApp válido en el checkout, el carrito se guarda en la plataforma (`POST /api/carrito`, al salir de cada campo). Si no paga, al día siguiente le llega un correo con el botón “Terminar mi compra”, que abre `/checkout?carrito=ID` y arma de nuevo el carrito y sus datos (`GET /api/carrito/:id`). El identificador vive en el navegador (`renovo-carrito-id`, en `Carrito.tsx`) y se borra al pagar. Mientras carga se ve “Cargando tu carrito…”: cámbiale el diseño si quieres. La privacidad de la tienda ya lo explica (sección 2 y 5).
- **Falta un enlace “Ingresar”** (por ejemplo en el pie de página) que lleve a `/ingresar`: es por donde entran los dueños a su panel. Ponlo donde te parezca, discreto.

## Novedades del 12-12-2026

**Tu web ya está publicada en https://somosrenovo.cl** (decisión de Matías). Hice estos cambios en tu código para que funcione en Cloudflare y pueda cobrar. Haz `git pull` antes de seguir:

1. **Sitio estático.** `next.config.ts` tiene `output: "export"`: `npm run build` deja todo en `out/` y Cloudflare lo sirve tal cual. Saqué `cacheComponents` y `partialPrefetching` porque no funcionan en Cloudflare. Con esto **no se pueden usar** rutas de API (`src/app/api`), `cookies()`, `headers()` ni páginas que se armen en cada visita. Leer archivos al compilar sí se puede (como hace `TextoLegal`).
2. **El pago ya funciona.** “Ir a pagar” crea el pedido en la plataforma y abre Mercado Pago (`pagar` en `Checkout.tsx`). El botón dice “Abriendo Mercado Pago…” mientras espera.
3. **Packs con id.** Cada pack de `Catalogo.tsx` tiene su `id` (`pack-stand-tarjeta`, etc.); antes se usaba el nombre y la plataforma no lo reconocía.
4. **Pantallas de vuelta** en `/compra/exito`, `/compra/pendiente` y `/compra/error` (`src/components/ResultadoCompra.tsx`). Son simples, con tu estilo; **rediséñalas como quieras**, pero mantén la consulta del estado y el `vaciar()` del carrito al quedar pagado.
5. **Contacto:** el formulario envía a la plataforma (`${PLATAFORMA}/api/contacto`) y borré `src/app/api/contacto`. Ya no se usan Resend ni Google Sheets.
6. **Textos legales:** tus páginas ahora son `/terminos-de-venta` y `/privacidad-tienda`, porque `/terminos` y `/privacidad` son de la plataforma (las del panel y las páginas de los locales). Actualicé el pie de página y el checkout.
7. **En tu computador:** crea `.env.local` con `NEXT_PUBLIC_PLATAFORMA=https://somosrenovo.cl` para que el checkout y el contacto funcionen con `npm run dev`. **Ojo: los pagos que completes son reales.** Llega hasta que se abra Mercado Pago y cierra.
8. **Publicar:** ahora lo haces tú con el botón de GitHub (ver “Novedades del 13-12-2026”, arriba). No necesitas la cuenta de Cloudflare ni ninguna clave.
9. **Vercel ya no se usa.** Puedes borrar el proyecto en Vercel (su plan gratis no permite uso comercial).

Las rutas que tu web responde en somosrenovo.cl son: `/`, `/productos`, `/checkout`, `/compra/…`, `/preguntas`, `/quienes-somos`, `/envios`, `/cambios-y-devoluciones`, `/terminos-de-venta`, `/privacidad-tienda`, `/contacto`, `/img/…`, `/_next/…` y `favicon.ico`. **Si creas una página nueva, avísame** para agregarla; si no, la va a responder la plataforma (y dará “no encontrado”).

## Quién hace qué

| Tú (Valentina) | Claude |
|---|---|
| Diseño, textos y pantallas de la web | Publicación en Cloudflare |
| Carrito y formulario del checkout (como ya están) | Cobro con Mercado Pago, pedidos, correos y boletas |
| Las 3 pantallas de resultado del pago (abajo) | El formulario de contacto del lado del servidor |
| | Claves y secretos (nunca van en este repositorio) |

## 1. Publicación en Cloudflare (no en Vercel)

La web se va a publicar en **Cloudflare Workers** con el adaptador oficial de Next.js (OpenNext). Claude lo agrega en una rama `claude/cloudflare` con un pull request para que lo revises; no cambia cómo trabajas (`npm run dev` sigue igual).

Para que funcione en Cloudflare:

- **Imágenes:** usa `next/image` como hasta ahora; Claude deja `images.unoptimized` activado en `next.config.ts`. Sube las imágenes ya optimizadas (WebP o JPG de hasta ~1600 px y bajo ~200 KB).
- **Sin claves en el código ni en Vercel.** Si algo necesita una clave, pídelo en las preguntas.
- **Nada de Node exclusivo** en rutas del servidor (por ejemplo, `fs`). Las páginas normales no tienen problema.

Cuando esté publicada en Cloudflare, Vercel se apaga.

## 2. Checkout con Mercado Pago

**No conectes Mercado Pago tú.** Tu botón “Continuar al pago” solo tiene que enviar el pedido a la plataforma y abrir el link que ella devuelve.

En `pagar` de `src/components/Checkout.tsx`:

```ts
const r = await fetch("https://somosrenovo.cl/api/pedido", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    items: items.map((i) => ({ id: i.id, cantidad: i.cantidad })),
    cliente: { nombre, correo, telefono },
    entrega: { region, comuna, calle, depto },   // o { retiro: true } si elige retiro en Quilicura
    factura: factura ? { rut, razon, giro } : null,
  }),
});
const datos = await r.json();
if (r.ok) window.location.href = datos.url;      // abre el pago de Mercado Pago
else setAviso(datos.error);                       // el mensaje ya viene escrito para el cliente
```

- **Los precios los calcula la plataforma**, no la web: aunque alguien cambie el precio en su navegador, se cobra el correcto. Por eso solo se envían `id` y `cantidad`.
- **`id` de cada producto:** `stand`, `tarjeta`, `mesa`, `pack-stand-tarjeta`, `pack-3-tarjetas`, `pack-6-mesas`, `pack-12-mesas`, `combo-local`. Usa exactamente estos.
- **Envío:** gratis desde $29.990; bajo eso dice “Por pagar al recibir” (como ya lo tienes). La plataforma aplica la misma regla.
- **Junto al botón de pagar**, en letra legible: “Esta tienda no acepta el derecho a retracto. Revisa bien tu compra antes de pagar.” con un link a `/terminos`.
- Mientras el pago se crea, deja el botón deshabilitado con “Abriendo Mercado Pago…”.

### Las 3 pantallas que diseñas tú

Mercado Pago devuelve al cliente a una de estas páginas, con `?pedido=CÓDIGO` en el link:

| Página | Cuándo | Qué dice |
|---|---|---|
| `/compra/exito` | Pago aprobado | Gracias, número de pedido, “te enviamos el detalle a tu correo”, cuándo sale el envío y que te escribimos para activar tu página. **Vacía el carrito aquí.** |
| `/compra/pendiente` | Pago en revisión (por ejemplo, transferencia) | Que el pedido queda reservado y le avisamos por correo cuando se confirme. |
| `/compra/error` | Pago rechazado o cancelado | Que no se cobró nada y un botón para volver a intentar (el carrito sigue lleno). |

## 3. Formulario de contacto

Desde ahora llega al correo hola@ a través de la plataforma (decisión de Matías). Quita Resend y Google Sheets de `src/app/api/contacto/route.ts` y, en el formulario, envía directo a la plataforma:

```ts
const r = await fetch("https://somosrenovo.cl/api/contacto", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ nombre, telefono, negocio, interes, mensaje }),
});
// r.ok → muestra tu aviso de éxito; si no, (await r.json()).error
```

`interes` puede ser: “No sé todavía”, “Stand”, “Tarjeta”, “Tarjetas de mesa”, “Plan Pro” o “Varios productos”.

## 4. Estado (actualizado el 12-12-2026)

**Ya funciona en somosrenovo.cl** (publicado el 12-12-2026): `/api/pedido`, `/api/contacto` y la consulta del estado del pedido (abajo). Puedes quitar el aviso “estará disponible muy pronto”.

⚠️ **Cada pago que hagas aquí es real** (son las credenciales de Mercado Pago de la empresa). Para probar sin pagar, llega hasta que se abra Mercado Pago y cierra la pestaña. Claude va a habilitar un sitio de pruebas con pagos de mentira y te avisa aquí.

Conecta tu código así:

```ts
// src/lib/plataforma.ts
export const PLATAFORMA = process.env.NEXT_PUBLIC_PLATAFORMA ?? "https://somosrenovo.cl";
```

y usa `${PLATAFORMA}/api/pedido` y `${PLATAFORMA}/api/contacto` en los `fetch`. Tu web puede llamar a la plataforma desde `http://localhost:3000`, `https://paginawebrenovo.vercel.app` y `https://somosrenovo.cl`; si usas otra dirección, avísame.

### Pantallas de vuelta: cómo saber el estado

En `/compra/exito`, `/compra/pendiente` y `/compra/error`, lee `pedido` del link y consulta:

```ts
const r = await fetch(`${PLATAFORMA}/api/pedido/${pedido}`);
const datos = await r.json();
// { pedido: "R7KQ2M9X", estado: "pagado" | "pendiente" | "rechazado", total: 29980, envio: "gratis" | "por_pagar" | "retiro",
//   items: [{ id: "stand", nombre: "Stand Renovo", cantidad: 1 }] }
```

- Muestra lo que diga `estado`, aunque la página sea otra (a veces Mercado Pago vuelve a “pendiente” y el pago se aprueba segundos después). Si está `pendiente`, puedes volver a consultar cada 5 segundos durante un minuto.
- No trae datos personales, así que el link se puede compartir sin problema.
- Desde `http://localhost:3000` Mercado Pago no vuelve solo a tu página: muestra un botón “Volver al sitio”. En producción vuelve solo.

### Errores

Si algo falla, la respuesta trae `{ error: "texto para el cliente" }` con código 400 (datos), 429 (demasiados intentos) o 502/503 (Mercado Pago). Muestra ese texto tal cual.

### Botón “Pruébalo en tu celular”

Ya apunta a **https://somosrenovo.cl/cafe-aurora** (lo cambié en `src/components/Pruebalo.tsx`). Es una cafetería ficticia y lo dice en la página; tiene carta con pedidos, datos de transferencia de ejemplo, sellos y Wi-Fi. Los pedidos de prueba llegan al WhatsApp de Renovo. Si quieres que se vea distinta (fotos, colores), pídelo en las preguntas.

## 5. Cambios del 28-12-2026 (decisiones de Matías)

- **Precios en un solo lugar:** `src/lib/precios.ts`. La web pasa sola del precio de lanzamiento al normal el 1 de enero a las 00:00 (hora de Chile), igual que la plataforma. Ya no hay precios escritos a mano en Catálogo, Productos ni packs. Si cambia un precio, avísale a Claude para cambiarlo también en la plataforma.
- **Para ver los precios normales antes de tiempo:** en el sitio de pruebas agrega `?precios=normales` a la dirección.
- **Plan Pro en pausa:** aparece como “Próximamente”, sin precio ni botón, porque el panel nuevo todavía no trae la agenda, el carrito ni las estadísticas. Tampoco se ofrecen Wi-Fi ni envío de comprobante hasta que existan en el panel nuevo. El texto del sello circular (`Plataforma.tsx`) es provisorio: cámbialo si quieres.
