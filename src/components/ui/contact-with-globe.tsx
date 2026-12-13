"use client";

// Basado en "Contact with Globe" (ScrollX UI), adaptado a Renovo:
// colores marfil, contacto por WhatsApp y globo centrado en Chile.
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Mail, Phone } from "lucide-react";
import * as d3 from "d3";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import { cn } from "@/lib/utils";
import { PLATAFORMA } from "@/lib/plataforma";

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

const INTERESES = ["No sé todavía", "Stand", "Tarjetas", "Tarjetas de mesa"];

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.43 9.45-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43M20.08 3.9A11.3 11.3 0 0 0 12.05.58C5.79.58.7 5.67.7 11.92c0 2 .52 3.95 1.52 5.67L.6 23.5l6.03-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.33-8.03" />
    </svg>
  );
}

interface WorldAtlas extends Topology {
  objects: { countries: GeometryCollection };
}

// Globo de líneas que gira solo y se puede arrastrar.
// La rotación vive en una ref y se dibuja directo con d3 (sin estado de React por cuadro),
// para no bloquear la navegación de la página mientras gira.
function GlobeWireframe({ className, start = [-70.67, -33.45] }: { className?: string; start?: [number, number] }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);
  const [world, setWorld] = useState<d3.GeoPermissibleObjects[]>([]);
  const rot = useRef<[number, number]>([-start[0], -start[1]]);
  const drag = useRef<[number, number] | null>(null);
  const visible = useRef(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize(el.offsetWidth));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((r) => r.json())
      .then((w: WorldAtlas) => setWorld(feature(w, w.objects.countries).features))
      .catch(() => setWorld([]));
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !size) return;
    const projection = d3.geoOrthographic().scale(size * 0.45).translate([size / 2, size / 2]).precision(0.1);
    const path = d3.geoPath(projection);
    const sel = d3.select(svg);
    sel.selectAll("*").remove();
    const grat = sel.append("path").datum(d3.geoGraticule()()).attr("fill", "none").attr("stroke", "currentColor").attr("opacity", 0.12);
    const countries = sel
      .selectAll<SVGPathElement, d3.GeoPermissibleObjects>("path.country")
      .data(world)
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("fill", "none")
      .attr("stroke", "currentColor")
      .attr("stroke-width", 0.6);
    const sphere = sel.append("path").datum({ type: "Sphere" } as d3.GeoPermissibleObjects).attr("fill", "none").attr("stroke", "currentColor").attr("stroke-width", 1.5).attr("opacity", 0.8);

    const draw = () => {
      projection.rotate(rot.current);
      grat.attr("d", (d) => path(d) ?? "");
      countries.attr("d", (d) => path(d) ?? "");
      sphere.attr("d", (d) => path(d) ?? "");
    };
    draw();

    let id = 0;
    const tick = () => {
      if (visible.current && !drag.current) {
        rot.current = [(rot.current[0] + 0.2) % 360, rot.current[1]];
        draw();
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);

    const el = svg;
    const down = (e: PointerEvent) => (drag.current = [e.clientX, e.clientY]);
    const move = (e: PointerEvent) => {
      if (!drag.current) return;
      const [x0, y0] = drag.current;
      drag.current = [e.clientX, e.clientY];
      const [x, y] = rot.current;
      rot.current = [x + (e.clientX - x0) * 0.5, Math.max(-90, Math.min(90, y - (e.clientY - y0) * 0.5))];
      draw();
    };
    const up = () => (drag.current = null);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", up);
    return () => {
      cancelAnimationFrame(id);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointerleave", up);
    };
  }, [size, world]);

  return (
    <div ref={boxRef} className={cn("relative aspect-square", className)}>
      <svg ref={svgRef} width={size} height={size} className="cursor-grab touch-none active:cursor-grabbing" />
    </div>
  );
}

// Separador de puntitos
function FormDots() {
  return (
    <div role="separator" className="h-4 w-full text-[#FBF2E0]/30">
      <div
        className="h-full w-full"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
          backgroundSize: "6px 100%",
          maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      />
    </div>
  );
}

const campo =
  "w-full rounded-xl border border-[#FBF2E0]/25 bg-[#FBF2E0]/5 px-4 py-3 text-[16px] text-[#FBF2E0] outline-none transition-all duration-200 placeholder:text-[#FBF2E0]/40 focus:border-[#FBF2E0]/70 focus:ring-2 focus:ring-[#FBF2E0]/15";
const etiqueta = "text-xs font-semibold uppercase tracking-widest text-[#FBF2E0]/60";

export interface ContactWithGlobeProps {
  /** Número de WhatsApp en formato internacional, solo dígitos (ej: 56912345678) */
  whatsapp: string;
  /** Cómo se muestra el número */
  whatsappLabel: string;
  /** Correo opcional: si no se indica, no se muestra */
  email?: string;
  className?: string;
}

export default function ContactWithGlobe({ whatsapp, whatsappLabel, email, className }: ContactWithGlobeProps) {
  const [nombre, setNombre] = useState("");
  const [negocio, setNegocio] = useState("");
  const [interes, setInteres] = useState(INTERESES[0]);
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [estado, setEstado] = useState<"" | "enviando" | "listo" | "error">("");

  const links = [
    { Icon: WhatsAppIcon, label: whatsappLabel, href: `https://wa.me/${whatsapp}` },
    ...(email ? [{ Icon: Mail, label: email, href: `mailto:${email}` }] : []),
  ];

  const texto = () =>
    [
      `Hola, soy ${nombre}${negocio ? `, tengo ${negocio}` : ""}.`,
      `Me interesa: ${interes}.`,
      mensaje,
    ]
      .filter(Boolean)
      .join("\n");

  // Botón "Enviar mensaje por WhatsApp": abre WhatsApp con el mensaje listo
  const porWhatsApp = (form: HTMLFormElement) => {
    if (!form.reportValidity()) return;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(texto())}`, "_blank", "noopener");
  };

  // Botón "Quiero que me contacten": envía los datos a Renovo
  const pedirContacto = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!telefono.trim()) {
      setEstado("");
      document.getElementById("contacto-telefono")?.focus();
      return;
    }
    setEstado("enviando");
    try {
      const r = await fetch(`${PLATAFORMA}/api/contacto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, negocio, interes, telefono, mensaje }),
      });
      if (r.ok) {
        // Formulario vacío para la próxima vez
        setNombre("");
        setNegocio("");
        setInteres(INTERESES[0]);
        setTelefono("");
        setMensaje("");
        setEstado("listo");
      } else {
        setEstado("error");
      }
    } catch {
      setEstado("error");
    }
  };

  return (
    <section className={cn("relative w-full overflow-hidden bg-ink py-12 text-[#FBF2E0] lg:py-20", className)}>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-10 flex flex-col items-center gap-4 text-center lg:mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
            className="font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.02em] lg:text-[60px]"
          >
            Contáctanos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: smoothEase }}
            className="max-w-md text-[17px] text-[#FBF2E0]/80"
          >
            ¿Tienes dudas sobre los productos o los planes? Escríbenos y te ayudamos a elegir.
          </motion.p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.2, ease: smoothEase }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-[24px] font-bold">Hablemos</h2>
              <p className="max-w-xs text-[15px] leading-relaxed text-[#FBF2E0]/75">
                La forma más rápida es WhatsApp. También puedes escribirnos un correo.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {links.map(({ Icon, label, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: smoothEase }}
                  className="group flex w-fit items-center gap-3 text-[16px] text-[#FBF2E0]/80 transition-colors duration-200 hover:text-[#FBF2E0]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FBF2E0]/25 bg-[#FBF2E0]/5 transition-all duration-200 group-hover:border-[#FBF2E0]/70 group-hover:bg-[#FBF2E0]/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  {label}
                </motion.a>
              ))}
            </div>

            <div className="relative h-52 overflow-hidden text-[#FBF2E0]/70 lg:h-64">
              <GlobeWireframe className="absolute left-0 top-0 w-full" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
            </div>
          </motion.div>

          <motion.form
            onSubmit={pedirContacto}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.35, ease: smoothEase }}
            className="flex flex-col gap-5 rounded-2xl border border-[#FBF2E0]/25 bg-[#171717] p-6 sm:p-8"
          >
            <div>
              <h2 className="mb-0.5 font-display text-[22px] font-bold">¿Cómo quieres que te contactemos?</h2>
              <p className="text-[15px] text-[#FBF2E0]/70">Déjanos tus datos y te contactaremos, o escríbenos directo por WhatsApp.</p>
            </div>

            <FormDots />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className={etiqueta}>Nombre</span>
                <input required value={nombre} onChange={(e) => setNombre(e.target.value)} type="text" autoComplete="name" placeholder="Tu nombre" className={campo} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={etiqueta}>Tipo de negocio</span>
                <input required value={negocio} onChange={(e) => setNegocio(e.target.value)} type="text" placeholder="Ej: cafetería, barbería" className={campo} />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className={etiqueta}>¿Qué te interesa?</span>
                <span className="relative">
                  <select value={interes} onChange={(e) => setInteres(e.target.value)} className={cn(campo, "appearance-none pr-10 [&>option]:bg-ink")}>
                    {INTERESES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#FBF2E0]/70" aria-hidden />
                </span>
              </label>
              <label className="flex flex-col gap-2">
                <span className={etiqueta}>Teléfono</span>
                <input id="contacto-telefono" value={telefono} onChange={(e) => setTelefono(e.target.value)} type="tel" autoComplete="tel" placeholder="+56 9 1234 5678" className={campo} />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className={etiqueta}>
                Mensaje <span className="normal-case tracking-normal text-[#FBF2E0]/45">(opcional)</span>
              </span>
              <textarea
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Cuéntanos en qué te podemos ayudar"
                rows={3}
                className={cn(campo, "resize-none")}
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={estado === "enviando"}
                className="group flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#FBF2E0] px-5 text-[16px] font-bold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {estado === "enviando" ? "Enviando…" : "Quiero que me contacten"}
              </button>
              <button
                type="button"
                onClick={(e) => porWhatsApp(e.currentTarget.form!)}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#FBF2E0] px-5 text-[16px] font-bold transition-colors hover:bg-[#FBF2E0]/10"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Enviar por WhatsApp
              </button>
            </div>

            <p aria-live="polite" className="min-h-[1.25em] text-[15px]">
              {estado === "error" && "No pudimos enviar tus datos. Escríbenos por WhatsApp, por favor."}
              {estado === "" && !telefono && "Para que te contactemos, déjanos tu teléfono."}
            </p>
          </motion.form>

          {/* Aviso de éxito */}
          {estado === "listo" && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-5" onClick={() => setEstado("")}>
              <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="exito-titulo"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-3xl border border-[#FBF2E0]/30 bg-[#171717] p-7 text-center text-[#FBF2E0]"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FBF2E0] text-ink">
                  <Check className="h-8 w-8" strokeWidth={2.6} aria-hidden />
                </span>
                <h2 id="exito-titulo" className="mt-4 font-display text-[26px] font-bold leading-tight">
                  Formulario enviado con éxito
                </h2>
                <p className="mt-2 text-[17px] text-[#FBF2E0]/85">Pronto te contactaremos.</p>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setEstado("")}
                  className="mt-6 h-12 w-full rounded-xl bg-[#FBF2E0] text-[17px] font-bold text-ink transition-opacity hover:opacity-90"
                >
                  Aceptar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
