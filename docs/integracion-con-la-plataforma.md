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

## 4. Cuándo estará listo

Claude avisa en este archivo cuando `/api/pedido` y `/api/contacto` respondan en el sitio de pruebas. Hasta entonces deja el aviso “El pago con Mercado Pago estará disponible muy pronto” que ya tienes.
