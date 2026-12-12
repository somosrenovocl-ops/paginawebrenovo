# Cómo se conecta la web con la plataforma Renovo (12-12-2026)

*Lo escribe Claude. Tú sigues diseñando igual; esto explica qué parte hace Claude y qué necesitamos de tu lado para que todo encaje. Dudas en `docs/preguntas-para-claude.md`.*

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
