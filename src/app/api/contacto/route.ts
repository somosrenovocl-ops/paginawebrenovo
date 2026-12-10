// Recibe el formulario "Quiero que me contacten" y lo envía por correo a Renovo.
// Usa Resend (resend.com): definir RESEND_API_KEY en las variables de entorno de Vercel.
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
  if (!clave) {
    return Response.json({ error: "Envío de correos sin configurar" }, { status: 503 });
  }

  const filas = [
    ["Nombre", nombre],
    ["Tipo de negocio", negocio],
    ["Le interesa", interes],
    ["Teléfono", telefono],
    ["Mensaje", mensaje || "(sin mensaje)"],
  ];

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Renovo web <onboarding@resend.dev>",
      to: [PARA],
      subject: `Quiere que lo contacten: ${nombre}`,
      html: filas.map(([k, v]) => `<p><strong>${k}:</strong> ${escapar(v).replace(/\n/g, "<br>")}</p>`).join(""),
    }),
  });

  return r.ok ? Response.json({ ok: true }) : Response.json({ error: "No se pudo enviar" }, { status: 502 });
}
