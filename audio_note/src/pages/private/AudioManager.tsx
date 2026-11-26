import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Music4, Upload } from "lucide-react";

interface Audio {
  id: number;
  nombre: string;
  url: string;
}

export default function AudioManager() {
  const [audios, setAudios] = useState<Audio[]>([]);
  const [nombre, setNombre] = useState<string>("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const API_URL = "http://localhost:5000/api/audio";

  const fetchAudios = async () => {
    try {
      const res = await fetch(API_URL);
      const data: Audio[] = await res.json();
      setAudios(data);
    } catch (err) {
      console.error("Error al obtener audios:", err);
    }
  };

  useEffect(() => {
    fetchAudios();
  }, []);

  const handleArchivoChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setArchivo(event.target.files[0]);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!nombre || !archivo) {
      alert("Debes proporcionar nombre y archivo");
      return;
    }

    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("audio", archivo);

    setLoading(true);
    try {
      await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      setNombre("");
      setArchivo(null);
      fetchAudios();
    } catch (err) {
      console.error("Error al subir audio:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="section-kicker">
          <Music4 size={16} />
          Gestor auxiliar
        </span>
        <h1 className="section-title">Gestion de audios con una presentacion mas moderna.</h1>
        <p className="section-copy">Incluso esta pantalla de apoyo ahora comparte paneles, espaciado y jerarquia visual con el resto del frontend.</p>
      </section>

      <section className="section-grid">
        <article className="glass-panel">
          <h2 className="page-section-title">Subir un audio</h2>
          <form className="audio-list" onSubmit={handleSubmit}>
            <input
              className="input-shell"
              type="text"
              placeholder="Nombre del audio"
              value={nombre}
              onChange={(event) => setNombre(event.target.value)}
            />
            <input className="input-shell" type="file" accept="audio/*" onChange={handleArchivoChange} />
            <button className="cta-button" type="submit" disabled={loading}>
              <Upload size={18} />
              {loading ? "Subiendo..." : "Subir audio"}
            </button>
          </form>
        </article>

        <article className="glass-panel">
          <h2 className="page-section-title">Audios disponibles</h2>
          {audios.length === 0 ? (
            <div className="empty-state">
              <h3>No hay audios</h3>
              <p>Sube un archivo para poblar esta vista.</p>
            </div>
          ) : (
            <div className="audio-list">
              {audios.map((audio) => (
                <article key={audio.id} className="audio-list-item">
                  <strong>{audio.nombre}</strong>
                  <audio controls style={{ width: "100%", marginTop: "0.75rem" }}>
                    <source src={`http://localhost:5000/${audio.url}`} type="audio/mpeg" />
                    Tu navegador no soporta audio.
                  </audio>
                </article>
              ))}
            </div>
          )}
        </article>
      </section>
    </div>
  );
}
