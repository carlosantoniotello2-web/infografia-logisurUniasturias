import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

/*
  Infografía interactiva (React + Tailwind + Recharts + Framer Motion)
  Caso: LOGISUR S.A.S. (empresa ficticia)

  Dependencias que debes instalar para ejecutar localmente:
    - react, react-dom
    - framer-motion
    - recharts
    - tailwindcss (configuración básica)

  Cómo usar:
    1. Crear proyecto Vite/CRA y configurar Tailwind.
    2. Instalar dependencias: npm i framer-motion recharts
    3. Copiar este fichero como src/Infografia_Logisur_Interactiva.jsx
    4. Importarlo en App.jsx y renderizar <InfografiaLogisur />

  Nota: el diseño está pensado "mobile-first" y es responsive.
*/

export default function InfografiaLogisur() {
  // --- Datos base (líneas base ficticias para Logisur S.A.S.)
  const baseline = {
    leadTimeDays: 10, // tiempo medio de entrega (días)
    defectPct: 6, // % pedidos con error
    onTimePct: 78, // % entregas a tiempo
    inventoryDays: 20, // días de inventario medio
    costPerOrder: 50, // coste relativo / unidad (unidad arbitraria)
  };

  // Mejora máxima esperada si se implementa al 100% (valores realistas basados en Lean+Six Sigma)
  const maxImprovements = {
    leadTime: 0.45, // reducción máxima del lead time (45%)
    defect: 0.85, // reducción máxima de defectos (85%)
    onTime: 0.20, // mejora sobre la distancia al 100% (20% del gap)
    inventory: 0.40, // reducción inventarios 40%
    cost: 0.35, // reducción coste por pedido 35%
  };

  // Estado: nivel de implementación (0-100)
  const [implementation, setImplementation] = useState(60); // valor inicial 60%

  // Presentación automática (play/pause)
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  // Secciones y duración asignada para presentación automática (en segundos)
  const sections = [
    { id: 0, title: "Portada", duration: 10 },
    { id: 1, title: "Diagnóstico", duration: 60 },
    { id: 2, title: "Propuesta (DMAIC)", duration: 90 },
    { id: 3, title: "Herramientas", duration: 90 },
    { id: 4, title: "Resultados esperados", duration: 80 },
    { id: 5, title: "Conclusión", duration: 30 },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    // calcula total duracion para referencia
    let idx = activeSection;
    const tick = () => {
      const next = (idx + 1) % sections.length;
      setActiveSection(next);
      idx = next;
    };
    const timeout = setTimeout(() => tick(), sections[activeSection].duration * 1000);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, activeSection]);

  // Cálculo de métricas proyectadas según nivel de implementación
  const level = implementation / 100;

  const projected = useMemo(() => {
    const leadTime = +(baseline.leadTimeDays * (1 - maxImprovements.leadTime * level)).toFixed(2);
    const defectPct = +(baseline.defectPct * (1 - maxImprovements.defect * level)).toFixed(2);
    // para onTime: acercamos al 100% usando un % del gap
    const onTime = +(baseline.onTimePct + (100 - baseline.onTimePct) * (maxImprovements.onTime * level)).toFixed(2);
    const inventoryDays = +(baseline.inventoryDays * (1 - maxImprovements.inventory * level)).toFixed(2);
    const costPerOrder = +(baseline.costPerOrder * (1 - maxImprovements.cost * level)).toFixed(2);
    return { leadTime, defectPct, onTime, inventoryDays, costPerOrder };
  }, [level]);

  // Datos para graficar
  const chartData = [
    {
      name: "Lead Time (d)",
      Base: baseline.leadTimeDays,
      Proyectado: projected.leadTime,
    },
    { name: "Defectos (%)", Base: baseline.defectPct, Proyectado: projected.defectPct },
    { name: "Entregas a tiempo (%)", Base: baseline.onTimePct, Proyectado: projected.onTime },
    { name: "Inventario (d)", Base: baseline.inventoryDays, Proyectado: projected.inventoryDays },
    { name: "Coste/pedido", Base: baseline.costPerOrder, Proyectado: projected.costPerOrder },
  ];

  // Contenido del DMAIC adaptado a Logisur
  const dmaic = [
    {
      phase: "DEFINE",
      focus: "Alcance: reducir lead time y defectos en la cadena logística de Logisur S.A.S.",
      actions: [
        "Charter del proyecto y VOC (voz del cliente)",
        "CTQs: tiempo de entrega, tasa de errores en picking, OTIF",
        "Stakeholders: operaciones, almacén, flota, TI, clientes clave",
      ],
    },
    {
      phase: "MEASURE",
      focus: "Medición y mapa del proceso (VSM)",
      actions: [
        "Recolectar datos de lead time, tiempos de ciclo, defectos por causa",
        "Mapa de flujo de valor (VSM) para identificar desperdicios",
        "Establecer línea base y sistemas de medición (SPC)",
      ],
    },
    {
      phase: "ANALYZE",
      focus: "Identificar causas raíz y cuellos de botella",
      actions: [
        "Análisis Pareto e Ishikawa para priorizar causas",
        "Identificar set-ups largos, errores en picking, rutas ineficientes",
        "AMFE para priorizar modos de fallo críticos",
      ],
    },
    {
      phase: "IMPROVE",
      focus: "Implementar soluciones Lean y Six Sigma",
      actions: [
        "5S y estandarización del trabajo en bodegas",
        "SMED para reducir tiempos de preparación",
        "Poka‑Yoke (checklists, sensores, escaneo de códigos) para evitar errores",
        "Kanban / pull para controlar inventario y evitar sobreproducción",
        "Optimización de rutas y planificación con datos reales",
      ],
    },
    {
      phase: "CONTROL",
      focus: "Sostener mejoras y escalar",
      actions: [
        "Tablero de control (KPIs) y control estadístico de procesos (CEP)",
        "Procedimientos operativos estandarizados (SOP)",
        "Planes de formación y auditorías periódicas",
      ],
    },
  ];

  const tools = [
    { id: "DMAIC", title: "DMAIC", short: "Estructura principal de mejora" },
    { id: "Poka", title: "Poka‑Yoke", short: "A prueba de errores (checklists, sensores)" },
    { id: "5S", title: "5S", short: "Organizar y estandarizar el lugar de trabajo" },
    { id: "Kanban", title: "Kanban", short: "Sistema pull para controlar inventario" },
    { id: "VSM", title: "VSM", short: "Mapeo del flujo de valor" },
    { id: "SMED", title: "SMED", short: "Reducir tiempos de cambio" },
    { id: "CEP", title: "CEP", short: "Control estadístico de procesos" },
    { id: "DOE", title: "DOE", short: "Diseño de experimentos para optimizar parámetros" },
    { id: "AMFE", title: "AMFE", short: "Análisis modal de fallos y efectos" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-4">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
        {/* HEADER */}
        <header className="flex items-center justify-between p-6 border-b">
          <div>
            <h1 className="text-2xl font-bold">Infografía Interactiva — Logisur S.A.S.</h1>
            <p className="text-sm text-gray-600 mt-1">Diagnóstico, propuesta (DMAIC), herramientas y resultados esperados</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Duración presentación equivalente</div>
            <div className="text-lg font-semibold">6:00 minutos</div>
          </div>
        </header>

        <div className="md:flex">
          {/* NAV */}
          <nav className="hidden md:block w-56 border-r">
            <ul className="p-4 space-y-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <button
                    className={`w-full text-left p-2 rounded-md transition  ${activeSection === i ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50'}`}
                    onClick={() => setActiveSection(i)}
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* MAIN */}
          <main className="flex-1 p-6">
            {/* CONTROLS */}
            <div className="flex items-center justify-between mb-4 gap-4">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium">Nivel implementación</label>
                <input
                  aria-label="Nivel de implementación"
                  type="range"
                  min={0}
                  max={100}
                  value={implementation}
                  onChange={(e) => setImplementation(Number(e.target.value))}
                />
                <div className="text-sm w-16 text-right">{implementation}%</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-3 py-2 rounded bg-indigo-600 text-white text-sm"
                >
                  {isPlaying ? 'Pausar presentación' : 'Reproducir presentación'}
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveSection(0);
                  }}
                  className="px-3 py-2 rounded border text-sm"
                >
                  Reiniciar
                </button>
              </div>
            </div>

            {/* SECTION RENDER */}
            <section aria-live="polite">
              {/* Portada */}
              {activeSection === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div className="p-6 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-400 text-white">
                    <h2 className="text-2xl font-bold">Proyecto de Mejora: Logisur S.A.S.</h2>
                    <p className="mt-2">Optimización de procesos logísticos mediante Lean & Six Sigma — objetivo: reducir lead time y defectos</p>
                    <div className="mt-4 text-sm bg-white bg-opacity-10 p-3 rounded">Autor: Estudiante — Curso: Mejora de Procesos</div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-white rounded shadow-sm">
                      <div className="text-sm text-gray-500">Estado actual (principal)</div>
                      <div className="mt-2 font-semibold">Lead time alto, errores en picking y inventarios sobredimensionados</div>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm">
                      <div className="text-sm text-gray-500">Objetivo</div>
                      <div className="mt-2 font-semibold">Reducir lead time y defectos; sostener mejoras con control estadístico</div>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm">
                      <div className="text-sm text-gray-500">Herramientas clave</div>
                      <div className="mt-2 font-semibold">DMAIC, Poka‑Yoke, 5S, Kanban, VSM, CEP</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Diagnóstico */}
              {activeSection === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h3 className="text-xl font-semibold">Diagnóstico sintético — Logisur S.A.S.</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Síntesis (3–5 viñetas)</h4>
                      <ul className="list-disc pl-5 mt-2 text-sm space-y-1">
                        <li>Lead time promedio: <strong>{baseline.leadTimeDays} días</strong> con alta variabilidad.</li>
                        <li>Tasa de errores en picking/entrega: <strong>{baseline.defectPct}%</strong>.</li>
                        <li>Inventarios con rotación lenta ~ <strong>{baseline.inventoryDays} días</strong>.</li>
                        <li>Procesos poco estandarizados; uso limitado de controles a prueba de error.</li>
                        <li>Falta de medición continua (SPC) y cuadros de mando operativos.</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Causas raíz (resumen)</h4>
                      <ol className="list-decimal pl-5 mt-2 text-sm space-y-1">
                        <li>Mapeo incompleto del flujo (no se identifica el cuello de botella).</li>
                        <li>Tiempos de cambio y preparación largos (SETUP).</li>
                        <li>Errores humanos en picking por falta de poka‑yoke y formación.</li>
                        <li>Planificación y control de inventario basados en reglas manuales.</li>
                      </ol>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm md:col-span-2">
                      <h4 className="font-medium">Evidencia y métricas base</h4>
                      <div className="mt-2 text-sm">
                        Los datos iniciales (muestra operativa) muestran: lead time medio {baseline.leadTimeDays}d, OTIF {baseline.onTimePct}% y tasa de errores {baseline.defectPct}% — suficiente para priorizar un proyecto DMAIC.
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Propuesta (DMAIC) */}
              {activeSection === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h3 className="text-xl font-semibold">Propuesta de mejora — DMAIC aplicada</h3>

                  <div className="mt-3 grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Resumen de la propuesta</h4>
                      <p className="text-sm mt-2">
                        Proyecto estructurado en DMAIC con metas SMART: reducir lead time en un 30–45% y defectos en 70–85% en 6 meses. Implementar Lean (5S, VSM, Kanban) y controles Poka‑Yoke en picking y entrega.
                      </p>

                      <div className="mt-3 text-sm">
                        <strong>Plazo sugerido:</strong> 6 meses (piloto en un centro de distribución + despliegue)
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Roadmap (hitos)</h4>
                      <ol className="list-decimal pl-5 mt-2 text-sm space-y-1">
                        <li>Semana 0–2: Charter, recolección datos y VSM.</li>
                        <li>Semana 3–6: Análisis raíz, AMFE y diseño de soluciones.</li>
                        <li>Semana 7–16: Pilotos (5S, poka‑yoke, SMED, Kanban).</li>
                        <li>Semana 17–24: Escalado y control estadístico (SPC) + formación.</li>
                      </ol>
                    </div>

                    <div className="md:col-span-2 p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">DMAIC — acciones clave (clic en cada bloque)</h4>
                      <div className="mt-3 grid sm:grid-cols-2 gap-3">
                        {dmaic.map((d) => (
                          <div key={d.phase} className="p-3 border rounded hover:shadow">
                            <h5 className="font-semibold">{d.phase}</h5>
                            <div className="text-sm mt-1 text-gray-700">{d.focus}</div>
                            <ul className="mt-2 text-sm pl-5 list-disc">
                              {d.actions.map((a, i) => (
                                <li key={i}>{a}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Herramientas */}
              {activeSection === 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h3 className="text-xl font-semibold">Herramientas aplicadas</h3>
                  <p className="text-sm">Explicación breve y ejemplos prácticos para Logisur.</p>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
                    {tools.map((t) => (
                      <ToolCard key={t.id} title={t.title} short={t.short} />
                    ))}
                  </div>

                  <div className="mt-4 p-4 bg-white rounded shadow-sm">
                    <h4 className="font-medium">Ejemplos prácticos de Poka‑Yoke</h4>
                    <ul className="list-disc pl-5 mt-2 text-sm">
                      <li>Escaneo obligatorio de código de barras antes de cerrar orden (previene error de picking).</li>
                      <li>Checklist digital con validaciones y alertas en PDA.</li>
                      <li>Soportes físicos que solo permiten encajar la pieza correcta (ensamblaje/packing).</li>
                    </ul>
                  </div>
                </motion.div>
              )}
              {/* Resultados esperados */}
              {activeSection === 4 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h3 className="text-xl font-semibold">Resultados esperados (simulable)</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">KPIs antes / después</h4>
                      <div className="mt-2 space-y-2 text-sm">
                        <div>Lead time: <strong>{baseline.leadTimeDays} → {projected.leadTime} días</strong></div>
                        <div>Defectos: <strong>{baseline.defectPct}% → {projected.defectPct}%</strong></div>
                        <div>Entregas a tiempo: <strong>{baseline.onTimePct}% → {projected.onTime}%</strong></div>
                        <div>Inventario (d): <strong>{baseline.inventoryDays} → {projected.inventoryDays} días</strong></div>
                        <div>Coste por pedido: <strong>{baseline.costPerOrder} → {projected.costPerOrder}</strong></div>
                      </div>

                      <div className="mt-4 text-xs text-gray-500">Mueve el slider "Nivel implementación" para ver proyecciones en tiempo real.</div>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Gráfica comparativa</h4>
                      <div style={{ width: '100%', height: 260 }} className="mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Base" fill="#8884d8" />
                            <Bar dataKey="Proyectado" fill="#82ca9d" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 p-4 bg-yellow-50 rounded text-sm">
                    <strong>Interpretación breve:</strong> con un nivel de implementación del {implementation}%, Logisur puede esperar una reducción significativa de lead time y defectos, mejorando la competitividad y reduciendo costes operativos.
                  </div>
                </motion.div>
              )}

              {/* Conclusión */}
              {activeSection === 5 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h3 className="text-xl font-semibold">Conclusiones y próximos pasos</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Conclusiones</h4>
                      <ul className="list-disc pl-5 mt-2 text-sm">
                        <li>La combinación Lean + Six Sigma con DMAIC y Poka‑Yoke es adecuada para Logisur.</li>
                        <li>Resultados esperados: reducción de lead time, defectos y costes; mayor OTIF.</li>
                        <li>Necesaria la inversión inicial en formación y digitalización de procesos.</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-white rounded shadow-sm">
                      <h4 className="font-medium">Próximos pasos</h4>
                      <ol className="list-decimal pl-5 mt-2 text-sm">
                        <li>Lanzar piloto en 1 centro (8–12 semanas).</li>
                        <li>Medir, aprender, ajustar y escalar (16 semanas siguientes).</li>
                        <li>Implementar tablero de control y auditorías trimestrales.</li>
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}
            </section>

            {/* FOOTER / REFERENCIAS */}
            <footer className="mt-6 text-xs text-gray-500">
              Referencias: material de clase (Lean Management, Seis Sigma, DMAIC, Poka‑Yoke). Documento creado para el caso ficticio Logisur S.A.S.
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

/* ToolCard: componente interno para mostrar herramientas */
function ToolCard({ title, short }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
      className="relative h-36 perspective"
      style={{ perspective: 1000 }}
    >
      <div
        className={`w-full h-full rounded shadow-sm p-4 bg-white transform-gpu transition-transform duration-500 ${
          flipped ? 'rotate-y-180' : ''
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div style={{ backfaceVisibility: 'hidden' }}>
          <h5 className="font-semibold">{title}</h5>
          <div className="text-sm mt-2">{short}</div>
          <div className="text-xs text-gray-400 mt-3">Pulsa para ver ejemplo</div>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            padding: '1rem',
          }}
        >
          <div className="text-sm font-medium">Ejemplo</div>
          <div className="text-xs mt-2 text-gray-700">
            {title === 'DMAIC' && 'Proyecto DMAIC: definir CTQ, medir lead time, analizar Pareto, implementar 5S/poka‑yoke y controlar con SPC.'}
            {title === 'Poka‑Yoke' && 'Ejemplo: escaneo obligatorio de SKU antes de packing; alerta si cantidad no coincide.'}
            {title === '5S' && 'Ejemplo: señalización y ubicación fija por almacenaje, reduciendo tiempo de búsqueda.'}
            {title === 'Kanban' && 'Ejemplo: tarjetas Kanban para reabastecimiento justo a tiempo en almacén.'}
            {title === 'VSM' && 'Ejemplo: identificar proceso con mayor lead time y eliminar esperas/colas.'}
            {title === 'SMED' && 'Ejemplo: reducir el tiempo de preparación de equipos para cambiar producto.'}
            {title === 'CEP' && 'Ejemplo: gráfico de control para supervisar tasa de errores por turno.'}
            {title === 'DOE' && 'Ejemplo: experimento para optimizar parámetros de empaquetado y reducir fallos.'}
            {title === 'AMFE' && 'Ejemplo: evaluar modo de fallo en picking y priorizar acciones preventivas.'}
          </div>
          <div className="text-xs text-gray-400 mt-3">Pulsa para volver</div>
        </div>
      </div>
    </div>
  );
}