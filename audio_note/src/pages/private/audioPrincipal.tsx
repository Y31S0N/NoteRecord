import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { ArrowLeft, FileText, Pause, Play, Trash } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import WaveSurfer from "wavesurfer.js";
import RegionsPlugin from "wavesurfer.js/dist/plugins/regions.esm.js";
import Zoom from "wavesurfer.js/dist/plugins/zoom.esm.js";

import Apunte from "../../components/Note";
import { useAuth } from "../../context/AuthContext";

type Audio = {
  id: string;
  titulo: string | null;
  audio_url: string;
};

type ApunteItem = {
  id: string;
  audio_id: string;
  timestamp_seconds: GLfloat;
  titulo: string;
  contenido: string;
  created_at: Date;
  updated_at: Date;
  fechaNueva: string;
};

const AudioPrincipal = () => {
  const notify = () => toast("No se pueden crear apuntes tan juntos.");

  const [loading, setLoading] = useState(true);
  const [openCreate, setOpenCreate] = useState(false);
  const [openCreateDel, setOpenCreateDel] = useState(false);
  const [idAEliminar, setIdAEliminar] = useState<string | null>(null);
  const [audio, setAudio] = useState<Audio>();
  const [titulo, setTitulo] = useState("");
  const [apuntes, setApuntes] = useState<ApunteItem[]>([]);
  const [waveReady, setWaveReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [altura, setAltura] = useState(210);
  const [seleccionado, setSeleccionado] = useState<string | null>(null);
  const [apunteAbierto, setApunteAbierto] = useState<string | null>(null);
  const [titleHeight, setTitleHeight] = useState(0);
  const [stickyToolbarEnabled, setStickyToolbarEnabled] = useState(true);

  const { token } = useAuth();
  const { id } = useParams();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const waveSurferRef = useRef<WaveSurfer | null>(null);
  const regionsRef = useRef<any>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  const stickyActive = Boolean(apunteAbierto);
  const stickyTitleTop = 0;
  const stickyWaveTop = stickyActive ? titleHeight : 0;
  const toolbarOffset = stickyActive ? stickyWaveTop + altura : 0;

  useEffect(() => {
    const ws = waveSurferRef.current;
    if (!ws) return;

    ws.setOptions({
      height: altura,
    });
  }, [altura]);

  useEffect(() => {
    const updateTitleHeight = () => {
      setTitleHeight(titleRef.current?.getBoundingClientRect().height ?? 0);
    };

    updateTitleHeight();
    window.addEventListener("resize", updateTitleHeight);

    return () => window.removeEventListener("resize", updateTitleHeight);
  }, [audio?.titulo, apunteAbierto]);

  function abrirApunte(apunteId: string) {
    setAltura(100);
    setApunteAbierto(apunteId);
    setSeleccionado(apunteId);

    const apunte = apuntes.find((item) => item.id === apunteId);
    if (!apunte) return;

    waveSurferRef.current?.setTime(apunte.timestamp_seconds);
  }

  const eliminarApunte = async (apunteId: string) => {
    console.log(apunteId);
    setOpenCreateDel(false);
  };

  const getAudio = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/audio/${id}`, {
        method: "GET",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!res.ok) throw new Error("Error al cargar audio");

      const result = await res.json();
      setAudio(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getAudio();
    }
  }, [id]);

  const getApuntes = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/apunte/audio/${id}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Error al cargar apuntes");

      const result: ApunteItem[] = await res.json();
      setApuntes(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getApuntes();
  }, [token]);

  const createRegions = () => {
    if (!waveReady || !apuntes.length || !regionsRef) return;

    const ws = waveSurferRef.current;
    const regions = regionsRef.current;
    if (!ws || !regions) return;

    regions.clearRegions();

    for (const item of apuntes) {
      regions.addRegion({
        start: item.timestamp_seconds,
        end: item.timestamp_seconds + 0.05,
        content: item.titulo,
        color: "rgba(56, 189, 248, 0.65)",
        drag: false,
        resize: false,
      });
    }
  };

  useEffect(() => {
    if (!waveSurferRef.current) return;
    createRegions();
  }, [apuntes, waveReady]);

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleString("es-CL", {
      hour: "2-digit",
      minute: "2-digit",
      month: "long",
      year: "numeric",
      day: "2-digit",
    });

  useEffect(() => {
    if (!containerRef.current || !audio) return;

    const regions = RegionsPlugin.create();
    regionsRef.current = regions;

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#8bdcff",
      progressColor: "#38bdf8",
      height: altura,
      autoScroll: true,
      cursorColor: "#f8fafc",
      minPxPerSec: 100,
      fillParent: false,
      dragToSeek: true,
      autoCenter: true,
      cursorWidth: 1,
      plugins: [
        regions,
        Zoom.create({
          scale: 0.8,
          maxZoom: 1000,
          exponentialZooming: true,
          deltaThreshold: 5,
        }),
      ],
      url: `http://localhost:5000${audio.audio_url}`,
    });

    waveSurferRef.current = ws;
    ws.on("ready", () => {
      setWaveReady(true);
      createRegions();
    });

    ws.on("play", () => setPlaying(true));
    ws.on("pause", () => setPlaying(false));

    return () => {
      ws.destroy();
      waveSurferRef.current = null;
      regionsRef.current = null;
    };
  }, [audio]);

  const togglePlay = () => {
    waveSurferRef.current?.playPause();
  };

  const verifyTime = () => {
    const ws = waveSurferRef.current;
    const regions = regionsRef.current;
    if (!ws || !regions) return;

    const time = ws.getCurrentTime();
    let pasa = true;

    apuntes.some((item) => {
      const startLine = Math.round(item.timestamp_seconds) - 4;
      const endLine = Math.round(item.timestamp_seconds) + 4;

      if (time >= startLine && time <= endLine) {
        pasa = false;
      }
    });

    if (pasa) {
      setOpenCreate(true);
    } else {
      notify();
    }
  };

  const confirmarEliminacion = () => {
    if (idAEliminar) {
      eliminarApunte(idAEliminar);
      setOpenCreateDel(false);
      setIdAEliminar(null);
    }
  };

  const handleCreateApunte = async () => {
    const ws = waveSurferRef.current;
    const regions = regionsRef.current;
    if (!ws || !regions) return;

    const time = ws.getCurrentTime();
    regions.addRegion({
      start: time,
      end: time + 0.1,
      content: "Nombre",
      color: "rgba(56, 189, 248, 0.65)",
      drag: false,
      resize: true,
    });

    const ahora = new Date();
    const newApunte: any = {
      audio_id: id,
      timestamp_seconds: Number(time.toFixed(2)),
      titulo,
      contenido: "",
      created_at: ahora,
      updated_at: ahora,
    };

    setApuntes([...apuntes, newApunte]);

    try {
      const res = await fetch("http://localhost:5000/api/apunte", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(newApunte),
      });

      if (!res.ok) throw new Error("Error al subir el apunte");

      await res.json();
      getAudio();
    } catch (err) {
      console.error("Error al crear apunte:", err);
    }

    setOpenCreate(false);
    setTitulo("");
  };

  if (!id) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h3>Cargando...</h3>
          <p>Estamos buscando el audio solicitado.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h3>Cargando audio...</h3>
          <p>Preparamos la onda y los apuntes asociados.</p>
        </div>
      </div>
    );
  }

  if (!audio) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h3>No se encontro el audio.</h3>
          <p>Revisa la biblioteca para abrir otro archivo disponible.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="audio-header">
          <div className="audio-title-block">
            <span className="section-kicker">Vista de detalle</span>
            <Link
              className="link-offset-2 link-underline link-underline-opacity-0"
              to="/audios"
              style={{ display: apunteAbierto ? "none" : "inline-flex" }}
            >
              <ArrowLeft size={16} />
              <span>Volver a la biblioteca</span>
            </Link>
            <h1
              ref={titleRef}
              className="section-subtitle"
              style={{
                position: stickyActive ? "sticky" : "relative",
                top: stickyTitleTop,
                zIndex: 40,
                marginTop: "0.5rem",
                marginBottom: 0,
                padding: "0.85rem 1rem",
                borderRadius: "1rem",
                background: stickyActive ? "rgba(8, 15, 29, 0.9)" : "rgba(8, 15, 29, 0.45)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                border: "1px solid rgba(148, 163, 184, 0.18)",
              }}
            >
              {audio.titulo ?? "Audio sin titulo"}
            </h1>
          </div>

          <div className="audio-player-controls">
            <span className="status-pill">{seleccionado ? "Apunte abierto" : "Escucha activa"}</span>
            <button className="boton-audio" type="button" onClick={verifyTime} disabled={openCreate}>
              <FileText className="mr-2 h-4 w-4" />
              <span className="crear-rep">Crear apunte</span>
            </button>
            <button className="boton-audio" type="button" onClick={togglePlay} disabled={openCreate}>
              {playing ? <Pause className="mr-2 h-4 w-4 arriba" /> : <Play className="mr-3 h-4 w-4 arriba" />}
              <span className="crear-rep">{playing ? "Pausar" : "Reproducir"}</span>
            </button>
          </div>
        </div>

        <div className="wave-shell">
          <div
            id="onda"
            ref={containerRef}
            style={{
              position: stickyActive ? "sticky" : "relative",
              top: stickyWaveTop,
              zIndex: 30,
              height: altura,
              transition: "opacity .3 ease, height 5s ease",
              opacity: openCreate ? 0.3 : 1,
              pointerEvents: openCreate ? "none" : "auto",
              background: "transparent",
            }}
          />
        </div>
      </section>

      <section className="glass-panel">
        {!apunteAbierto ? (
          <>
            <h2 className="page-section-title">Apuntes del audio</h2>
            <p className="section-copy">Selecciona una tarjeta para abrir el editor sincronizado con la marca de tiempo.</p>
          </>
        ) : (
          <>
            <div className="audio-toolbar">
              <div>
                <h2 className="page-section-title">Comienzo charla</h2>
                {/* <p className="section-copy">El toolbar puede mantenerse pegado debajo de la onda mientras editas.</p> */}
              </div>

              <label className="status-pill" htmlFor="sticky-toolbar-toggle">
                <input
                  id="sticky-toolbar-toggle"
                  className="form-check-input mt-0"
                  type="checkbox"
                  checked={stickyToolbarEnabled}
                  onChange={(event) => setStickyToolbarEnabled(event.target.checked)}
                />
                <span>Toolbar sticky</span>
              </label>
            </div>
          </>
        )}

        {!apunteAbierto ? (
          apuntes.length === 0 ? (
            <div className="empty-state">
              <h3>No hay apuntes todavia.</h3>
              <p>Crea el primero desde el reproductor para comenzar a documentar este audio.</p>
            </div>
          ) : (
            <div className="audio-list">
              {apuntes.map((item) => (
                <article key={item.id} className="note-card cartaa" onClick={() => abrirApunte(item.id)}>
                  <div className="note-card-header">
                    <div>
                      <h3 className="note-card-title">{item.titulo || "Apunte sin titulo"}</h3>
                      <p className="note-card-time">{item.timestamp_seconds}s</p>
                    </div>

                    <Dialog.Root open={openCreateDel} onOpenChange={setOpenCreateDel}>
                      <button
                        className="boton-audio trash"
                        onClick={(event) => {
                          event.stopPropagation();
                          setIdAEliminar(item.id);
                          setOpenCreateDel(true);
                        }}
                        disabled={openCreate}
                        type="button"
                      >
                        <Trash className="mr-2 h-4 w-4" />
                      </button>

                      <Dialog.Portal>
                        <Dialog.Overlay className="DialogOverlay fixed inset-0 bg-black/60 backdrop-blur-sm" />
                        <Dialog.Content
                          className="dialog-surface fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                          style={{ zIndex: 100 }}
                        >
                          <Dialog.Title>Eliminar apunte</Dialog.Title>
                          <p className="section-copy">
                            Seguro que quieres eliminar "{item.titulo}"? Esta accion no se puede deshacer.
                          </p>

                          <div className="dialog-actions">
                            <button className="ghost-button" onClick={() => setOpenCreateDel(false)} type="button">
                              Cancelar
                            </button>
                            <button className="danger-button action-icon-button" onClick={confirmarEliminacion} type="button">
                              Eliminar
                            </button>
                          </div>
                        </Dialog.Content>
                      </Dialog.Portal>
                    </Dialog.Root>
                  </div>

                  <div className="note-card-meta">
                    <span className="status-pill">{item.id === seleccionado ? "Seleccionado" : "Listo para abrir"}</span>
                    <div className="note-card-updated">
                      <strong>Ultima edicion</strong>
                      <span>{formatDate(item.updated_at)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : (
          <div style={{ position: "relative", zIndex: 2 }}>
            <Apunte stickyToolbar={stickyToolbarEnabled} toolbarOffset={toolbarOffset} />
          </div>
        )}
      </section>

      <Dialog.Root open={openCreate} onOpenChange={setOpenCreate}>
        <Dialog.Portal>
          <Dialog.Overlay className="DialogOverlay fixed inset-0 bg-black/60 backdrop-blur-sm" />
          <Dialog.Content
            className="dialog-surface fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ zIndex: 100 }}
          >
            <Dialog.Title>Crear apunte</Dialog.Title>
            <p className="section-copy">Asigna un titulo al nuevo punto destacado del audio.</p>

            <fieldset className="Fieldset" style={{ marginTop: "1rem", border: "none", padding: 0 }}>
              <label className="Label" htmlFor="tituloApunte">
                Titulo
              </label>
              <input
                className="dialog-input"
                type="text"
                id="tituloApunte"
                placeholder="Ej: Resumen del minuto 03"
                value={titulo}
                onChange={(event) => setTitulo(event.target.value)}
              />
            </fieldset>

            <div className="dialog-actions">
              <Dialog.Close asChild>
                <button className="ghost-button" type="button">
                  Cancelar
                </button>
              </Dialog.Close>
              <Dialog.Close asChild>
                <button className="cta-button" onClick={handleCreateApunte} type="button">
                  Crear apunte
                </button>
              </Dialog.Close>
            </div>

            <Dialog.Close asChild>
              <button
                className="action-icon-button"
                aria-label="Cerrar"
                style={{ position: "absolute", top: "1rem", right: "1rem", minHeight: "2.5rem", padding: "0.5rem" }}
                type="button"
              >
                <Cross2Icon />
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ToastContainer />
    </div>
  );
};

export default AudioPrincipal;
