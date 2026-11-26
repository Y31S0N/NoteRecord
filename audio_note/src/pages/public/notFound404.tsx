import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="section-kicker">
          <Compass size={16} />
          Error 404
        </span>
        <h1 className="section-title">La ruta que buscas no está disponible.</h1>
        <p className="section-copy">
          Puede que el enlace haya cambiado o que la página todavía no exista. Desde aquí puedes volver al inicio y
          retomar la navegación principal.
        </p>
        <div className="hero-actions">
          <Link className="cta-button" to="/">
            <ArrowLeft size={18} />
            Volver al inicio
          </Link>
        </div>
      </section>
    </div>
  );
}
