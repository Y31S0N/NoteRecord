import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ArrowRight, Clock3, Library, Plus, UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

interface Audio {
  id: string;
  titulo: string | null;
  audio_url: string;
  duracion: number;
  creado: string;
}

const formatDuration = (seconds: number) => {
  if (!seconds) return "Duracion pendiente";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.round(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${remainder}`;
};

export default function ListaAudios() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { token } = useAuth();
  const [audios, setAudios] = useState<Audio[]>([]);
  const [loading, setLoading] = useState(true);

  const getAudios = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/audio", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Error al cargar audios");
      const result: Audio[] = await res.json();
      setAudios(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAudios();
  }, [token]);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const nombre = file.name.replace(/\.[^/.]+$/, "");

    const formData = new FormData();
    formData.append("audio", file);
    formData.append("nombre", nombre);

    try {
      const res = await fetch("http://localhost:5000/api/audio", {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      const text = await res.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text };
      }

      if (!res.ok) throw new Error(data.error || "Error al subir el audio");

      getAudios();
    } catch (err: any) {
      console.error("Error al subir audio:", err.message || err);
    } finally {
      event.target.value = "";
    }
  };

  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="section-kicker">
          <Library size={16} />
          Biblioteca
        </span>
        <div className="audio-toolbar">
          <div>
            <h1 className="section-title">Tus audios en una vista clara y útil.</h1>
            <p className="section-copy">
              Sube nuevas grabaciones y entra directo al detalle de cada archivo para trabajar con apuntes
              sincronizados.
            </p>
          </div>

          <button className="cta-button" type="button" onClick={handleButtonClick}>
            <UploadCloud size={18} />
            Subir audio
          </button>
        </div>

        <input
          type="file"
          accept="audio/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <h3>{audios.length}</h3>
          <p>Audios disponibles en tu biblioteca.</p>
        </div>
        <div className="stat-card">
          <h3>Subida directa</h3>
          <p>Haz clic en el CTA principal y agrega nuevos archivos sin salir de la vista.</p>
        </div>
        <div className="stat-card">
          <h3>Notas vinculadas</h3>
          <p>Abre cada audio para crear apuntes sincronizados con el tiempo exacto.</p>
        </div>
      </section>

      <section className="glass-panel">
        <div className="audio-toolbar">
          <div>
            <h2 className="page-section-title">Lista de audios</h2>
            <p className="section-copy lista-audio-desc">Cada tarjeta resume el archivo y te lleva al reproductor completo.</p>
          </div>
          <button className="secondary-button" type="button" onClick={handleButtonClick}>
            <Plus size={18} />
            Agregar otro
          </button>
        </div>

        {loading ? (
          <div className="empty-state">
            <h3>Cargando audios...</h3>
            <p>Estamos preparando tu biblioteca.</p>
          </div>
        ) : audios.length === 0 ? (
          <div className="empty-state">
            <h3>Aun no tienes audios subidos.</h3>
            <p>Sube tu primera grabacion para empezar a trabajar con notas sincronizadas.</p>
          </div>
        ) : (
          <div className="audio-list">
            {audios.map((audio) => (
              <article key={audio.id} className="audio-list-item">
                <Link className="audio-list-link" to={`/audios/${audio.id}`}>
                  <div>
                    <strong>{audio.titulo ?? "Audio sin titulo"}</strong>
                    <span>{new Date(audio.creado).toLocaleDateString("es-CL")}</span>
                  </div>
                  <div className="audio-player-controls">
                    <span className="status-pill">
                      <Clock3 size={14} />
                      {formatDuration(audio.duracion)}
                    </span>
                    <span className="secondary-button">
                      Abrir
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
