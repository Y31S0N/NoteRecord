import { Headphones, Layers3, Sparkles, Workflow } from "lucide-react";

const values = [
  {
    icon: <Headphones size={20} />,
    title: "Escucha con contexto",
    description: "La interfaz pone el audio y los apuntes en el centro para reducir saltos entre tareas.",
  },
  {
    icon: <Workflow size={20} />,
    title: "Flujo continuo",
    description: "Desde la carga del archivo hasta la edición del apunte, cada paso busca sentirse natural.",
  },
  {
    icon: <Layers3 size={20} />,
    title: "Jerarquía clara",
    description: "Tarjetas, paneles y acciones rediseñadas para leer mejor y decidir más rápido.",
  },
];

export default function Somos() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="section-kicker">
          <Sparkles size={16} />
          Sobre Audio Note
        </span>
        <h1 className="section-title">Un espacio para trabajar con audio sin interfaces pesadas ni desordenadas.</h1>
        <p className="section-copy">
          Record Note nace para simplificar la relación entre grabaciones y notas. La visual apunta a una
          experiencia contemporánea,  clara y con ritmo de lectura.
        </p>
      </section>

      <section>
        <h2 className="page-section-title">Cómo se pensó el producto</h2>
        <div className="team-grid">
          {values.map((value) => (
            <article key={value.title} className="feature-card">
              <span className="section-kicker">
                {value.icon}
                {value.title}
              </span>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-panel">
        <h2 className="page-section-title">Dirección visual</h2>
        <p className="section-copy">
          La nueva línea mezcla fondos profundos, superficies translúcidas, bordes suaves y acciones destacadas para
          que el frontend se vea más actual sin perder legibilidad ni estructura.
        </p>
      </section>
    </div>
  );
}
