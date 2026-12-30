// Pausa de ventas (Matías, 28-12-2026): no se vende hasta que la plataforma esté terminada y auditada.
// Los productos se siguen viendo, con “Avísame cuando esté” en lugar de “Agregar al carrito”.
// Para volver a vender: VENTAS_ABIERTAS = true aquí y VENTAS_CERRADAS = "0" en la plataforma (lo hace Claude).
export const VENTAS_ABIERTAS: boolean = false;

/** Se muestran pero no se venden, aunque las ventas estén abiertas: esperan al perfil Gastronomía. */
const SOLO_VISIBLES = ["mesa", "pack-6-mesas", "pack-12-mesas", "combo-local"];

export const sePuedeComprar = (id: string) => VENTAS_ABIERTAS && !SOLO_VISIBLES.includes(id);
