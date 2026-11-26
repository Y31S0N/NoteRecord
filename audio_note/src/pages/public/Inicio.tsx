import { ArrowRight, AudioWaveform, LockKeyhole, NotebookPen, Search } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: <AudioWaveform size={20} />,
    title: "Biblioteca clara",
    description: "Sube tus grabaciones y mantenlas ordenadas con una vista limpia y fácil de recorrer.",
  },
  {
    icon: <NotebookPen size={20} />,
    title: "Apuntes sincronizados",
    description: "Convierte cada minuto importante del audio en una nota editable para estudiar, producir o archivar.",
  },
  {
    icon: <Search size={20} />,
    title: "Acceso inmediato",
    description: "Encuentra rápido lo que necesitas gracias a una navegación enfocada en contexto y lectura rápida.",
  },
  {
    icon: <LockKeyhole size={20} />,
    title: "Ingreso seguro",
    description: "Entra con tu cuenta de Google y mantén tu espacio de trabajo protegido desde el primer paso.",
  },
];

export default function Inicio() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <p className="section-title">Tus audios, apuntes y momentos clave en un solo lugar.</p>
        <p className="section-copy">
          Record Note organiza grabaciones, crea marcas sobre la onda y te ayuda a transformar audio largo en notas
          accionables sin perder contexto.
        </p>
        <div className="hero-actions">
          <Link className="cta-button" to="/login">
            Empezar ahora
            <ArrowRight size={18} />
          </Link>
          <Link className="secondary-button" to="/somos">
            Ver enfoque del proyecto
          </Link>
        </div>
      </section>

      <section className="section-grid">
        <div className="glass-panel">
          <p className="page-section-title">Una aplicación para escuchar, tomar notas y volver rápido a lo importante</p>
          <img src="./src/assets/ejemploApp.png" className="imgEx"/>
        </div>

        {/* <div className="stats-grid"> */}
          {/* <div className="stat-card">
            <h3>Audio + Notas</h3>
            <p>Una sola vista para escuchar y documentar.</p>
          </div> */}
          {/* <div className="stat-card">
            <h3>Flujo continuo</h3>
            <p>Menos fricción entre cargar, abrir, revisar y crear apuntes.</p>
          </div> */}
          {/* <div className="stat-card">
            <h3>Diseño adaptable</h3>
            <p>Tarjetas, paneles y acciones mejoradas para escritorio y móvil.</p>
          </div> */}
        {/* </div> */}
      </section>

      <section>
        <h2 className="page-section-title">Lo que puedes hacer</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <span className="section-kicker">{feature.icon}{feature.title}</span>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
