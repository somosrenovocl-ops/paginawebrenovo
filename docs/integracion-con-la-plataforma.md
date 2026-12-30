# Cómo se conecta la web con la plataforma

*Actualizado el 30-12-2026. Aquí va solo lo vigente; lo anterior está en la historia de git.*

## Quién responde cada dirección

Todo entra por somosrenovo.cl, que es de la plataforma. Ella le pasa a esta web `/`, `/productos`, `/checkout`, `/compra/…`, `/preguntas`, `/quienes-somos`, `/envios`, `/cambios-y-devoluciones`, `/terminos-de-venta`, `/privacidad-tienda`, `/contacto`, `/img/…`, `/_next/…` y `favicon.ico`. Lo demás (`/ingresar`, `/r/CÓDIGO`, `/cafe-aurora`, `/terminos`, `/privacidad`) lo responde la plataforma, así que los links a esas páginas van con `<a>`, no con `<Link>`.

Es un sitio estático: no se pueden usar rutas de API (`src/app/api`), `cookies()`, `headers()` ni páginas que se armen en cada visita.

## Lo que la web le pide a la plataforma

La dirección base está en `src/lib/plataforma.ts`.

| Para qué | Llamada | Dónde se usa |
|---|---|---|
| Crear el pedido y abrir Mercado Pago | `POST /api/pedido` | `Checkout.tsx` |
| Saber cómo quedó un pago | `GET /api/pedido/CÓDIGO` | `ResultadoCompra.tsx` |
| Guardar un carrito a medias y recuperarlo | `POST /api/carrito`, `GET /api/carrito/ID` | `Checkout.tsx` |
| Sugerencias de dirección | `GET /api/tienda/direcciones?q=…&comuna=…` | `CampoDireccion.tsx` |
| Formulario de contacto y “Avísame cuando esté” | `POST /api/contacto` | `ui/contact-with-globe.tsx` |

Si algo falla, la respuesta trae `{ error: "texto para el cliente" }`: se muestra tal cual.

### Reglas que no se pueden romper al rediseñar

- **La web manda solo `id` y `cantidad`; el precio lo pone la plataforma.** Los ids son `stand`, `tarjeta`, `mesa`, `pack-stand-tarjeta`, `pack-3-tarjetas`, `pack-6-mesas`, `pack-12-mesas` y `combo-local`.
- El campo de la calle conserva `name="calle"`. Sin número no deja pagar.
- En `/compra/exito`, el carrito se vacía cuando el pedido queda pagado. Las tres pantallas muestran lo que diga `estado`, aunque la dirección sea otra.
- Junto al botón de pagar va el aviso del derecho a retracto, con letra no más chica que el precio de al lado, y el link a `/cambios-y-devoluciones`.
- `interes` en el contacto: “No sé todavía”, “Stand”, “Tarjeta”, “Tarjetas de mesa”, “Plan Pro” o “Varios productos”.

## Estado

- **Venta en pausa** desde el 30-12-2026: los productos se ven y el botón dice “Avísame cuando esté”.
- **Precios:** la web y la plataforma pasan solas del precio de lanzamiento al normal el 1 de enero de 2027 a las 00:00 (hora de Chile). Para verlos antes, en pruebas agrega `?precios=normales`.
- **Plan Pro:** “Próximamente”, sin precio ni botón. Va a traer agenda, sellos y estadísticas. Los pedidos con carrito, la promoción destacada, la carta por horario y el Wi-Fi ya no existen en la plataforma: no hay que ofrecerlos.
- **Página de ejemplo:** `/cafe-aurora`, una cafetería ficticia que se edita en la plataforma. Los mensajes que se envían desde ahí llegan al WhatsApp de Renovo.

Las dudas y los pedidos van en `docs/preguntas-para-claude.md`.
