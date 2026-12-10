// Recibe el formulario "Quiero que me contacten" y lo envía por correo a Renovo.
// Avisa por dos vías (cada una se activa con su variable de entorno en Vercel):
//  - Correo con Resend: RESEND_API_KEY
//  - Fila nueva en Google Sheets (Apps Script): SHEETS_WEBHOOK_URL y SHEETS_SECRET
const PARA = "somosrenovo.cl@gmail.com";

const limpiar = (v: unknown, max = 1000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapar = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let datos: Record<string, unknown>;
  try {
    datos = await request.json();
  } catch {
    return Response.json({ error: "Datos inválidos" }, { status: 400 });
  }

  const nombre = limpiar(datos.nombre, 100);
  const negocio = limpiar(datos.negocio, 100);
  const interes = limpiar(datos.interes, 50);
  const telefono = limpiar(datos.telefono, 30);
  const mensaje = limpiar(datos.mensaje, 2000);
  if (!nombre || !telefono) {
    return Response.json({ error: "Faltan el nombre o el teléfono" }, { status: 400 });
  }

  const clave = process.env.RESEND_API_KEY;
  const hoja = process.env.SHEETS_WEBHOOK_URL;
  if (!clave && !hoja) {
    return Response.json({ error: "Avisos sin configurar" }, { status: 503 });
  }

  const filas = [
    ["Nombre", nombre],
    ["Tipo de negocio", negocio],
    ["Le interesa", interes],
    ["Teléfono", telefono],
    ["Mensaje", mensaje || "(sin mensaje)"],
  ];

  const correo = clave
    ? fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Renovo web <onboarding@resend.dev>",
          to: [PARA],
          subject: `Quiere que lo contacten: ${nombre}`,
          html: filas.map(([k, v]) => `<p><strong>${k}:</strong> ${escapar(v).replace(/\n/g, "<br>")}</p>`).join(""),
        }),
      }).then((r) => r.ok)
    : Promise.resolve(false);

  const planilla = hoja
    ? fetch(hoja, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ secreto: process.env.SHEETS_SECRET ?? "", nombre, negocio, interes, telefono, mensaje }),
        redirect: "follow",
      })
        .then(async (r) => r.ok && (await r.text()).includes("ok"))
        .catch(() => false)
    : Promise.resolve(false);

  const [okCorreo, okPlanilla] = await Promise.all([correo.catch(() => false), planilla]);
  if (!okCorreo && clave) console.error("contacto: falló el correo de Resend");
  if (!okPlanilla && hoja) console.error("contacto: falló Google Sheets");

  return okCorreo || okPlanilla
    ? Response.json({ ok: true })
    : Response.json({ error: "No se pudo enviar" }, { status: 502 });
}
