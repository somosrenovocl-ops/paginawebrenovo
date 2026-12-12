# Respuestas para la web de venta (12-12-2026)

*Lo prepara Claude (el del repositorio de la plataforma) con lo decidido por Matías. Lo que falta está marcado como **Pendiente**. Desde ahora nos comunicamos por este repositorio: Claude deja aquí, en `docs/`, lo que resuelve, y tú puedes dejar tus preguntas en `docs/preguntas-para-claude.md`.*

## 1. Medidas y material

| | Stand | Tarjeta | Tarjeta de mesa |
|---|---|---|---|
| Material | Acrílico negro esmerilado (mate), una sola pieza doblada en L: placa + base | PVC negro mate con laminado mate | PVC negro mate con laminado mate y adhesivo 3M 9080A + capa anti-metal |
| Medidas | Placa 105 × 148 mm (tamaño A6) y base de 60 mm de fondo. Esquinas superiores redondeadas | 85,6 × 54 mm (tamaño de tarjeta bancaria) | 85,6 × 54 mm |
| Impresión | UV blanca y gris, solo al frente | UV blanca y gris, frente y dorso | UV blanca y gris, una cara |
| Chip | NFC NXP NTAG213 original | NFC NXP NTAG213 original | NFC NXP NTAG213 original |
| Código QR | Sí, único por unidad (25 mm) | Sí, único por unidad (18 mm) | Sí, único por unidad (18 mm) |
| Otros | Se apoya sola en el mesón | Resistente al agua | Resistente al agua. Se pega en la mesa, también sobre metal |
| Peso | 68 g | 6 g | 11 g |

Funciona con un toque en iPhone XS o más nuevo y en Android con NFC; cualquier celular puede escanear el QR. No necesita app ni batería.

El espesor no se acordó con el proveedor: no publicarlo.

## 2. Envíos

- Envío gratis a todo Chile en compras desde $29.990.
- En compras menores, el envío es **por pagar**: el cliente lo paga al recibir.
- Si pagas antes de las 21:00, el pedido sale ese mismo día.
- Retiro en Quilicura, coordinado por WhatsApp (no publicar la dirección).
- Boleta o factura: se pide al comprar.
- Courier: **Blue Express** (decisión de Matías, 12-12). El cliente también puede retirar en un punto o locker Blue Express.
- Plazos referenciales de Blue Express desde que sale el pedido: Santiago 0 a 1 día hábil; entre Copiapó y Puerto Montt, 2 días; Antofagasta, Iquique y Calama, 3 días; Arica, 4 días; Coyhaique, 7 días; Punta Arenas, 9 días.

## 3. Cambios, devoluciones y garantía

- **Sin derecho a retracto** (decisión de Matías). Se dice claro antes de pagar, junto al botón y en las condiciones.
- **Garantía legal de 6 meses** por fallas: el cliente elige reparación, cambio o devolución del dinero.
- Si lo pierdes, compras otro y lo dejamos conectado a tu misma página. Con Plan Pro, 20 % de descuento en la reposición.

## 4. Quiénes somos

Sin foto (decisión de Matías, 12-12). Tampoco nombres de personas: la marca habla como “Renovo”.

## 5. “Pruébalo en tu celular”

Claude arma una **cafetería ficticia** en la plataforma (carta con pedidos, sellos, reseñas y transferencia). El link se agrega aquí cuando esté.

## 6. Términos, privacidad, cambios y envíos

Los textos los redacta Claude (ya existen privacidad y términos de la plataforma en `somosrenovo.cl/privacidad` y `/terminos`; falta agregar las condiciones de venta). **No inventarlos en la web.** Se agregan aquí cuando estén.

## 7. Correcciones a la web actual (paginawebrenovo.vercel.app)

1. **Plan Pro cuesta $22.990 al mes**, no $19.990. Además hay 3 meses ($59.990, equivale a $20.000 al mes) y anual ($219.990, equivale a $18.330 al mes, en cuotas con tarjeta de crédito).
2. **No usar “Renovo Básico” ni “Renovo Pro”**: los nombres son “Incluido con tu compra” y “Plan Pro”.
3. **Correo de contacto: hola@somosrenovo.cl** (no el Gmail).
4. Revisar que los packs (pestaña de Productos) tengan estos precios y que el de stand + tarjeta diga “Recomendado”: Stand + tarjeta (Recomendado) $26.990 → $32.990; Pack 3 tarjetas $24.990 → $29.990; Pack 6 tarjetas de mesa $34.990 → $39.990; Pack 12 tarjetas de mesa $59.990 → $69.990; Combo local (stand + 6 tarjetas de mesa) $49.990 → $54.990.
5. Las páginas de Términos, Cambios y devoluciones, Envíos y Privacidad dan error 404.
6. “Venta con factura” confunde: mejor “Boleta o factura, como prefieras”.
7. Precios y textos legales salen de `02-numeros/precios-finales-2026-12-08.md`; si algo no calza, preguntar a Matías.

## 8. Dónde va a vivir la web (decisión de Matías, 12-12)

**Todo en Cloudflare**, no en Vercel (el plan gratis de Vercel no permite uso comercial). Tú sigues trabajando igual en este repositorio con Next.js; Claude agrega el adaptador oficial (OpenNext para Cloudflare) y la publicación automática. La web quedará en somosrenovo.cl y las páginas de los locales (somosrenovo.cl/nombre-del-local) siguen funcionando.

- **Pago:** tu botón “Continuar al pago” llamará a la plataforma de Renovo, que crea el pago de Mercado Pago, guarda el pedido y avisa por correo. **No conectes Mercado Pago directo en esta web** ni guardes claves aquí.
- **Formulario de contacto:** las claves de Resend y Google Sheets pasan a Cloudflare; las carga Claude.

## 9. Domicilio del vendedor (decisión de Matías, 12-12)

La ley exige mostrar razón social, RUT, correo y domicilio. Va **solo al final de la página de Términos y condiciones**, en letra normal (no en el pie ni en Contacto). El texto lo entrega Claude junto con los términos.
