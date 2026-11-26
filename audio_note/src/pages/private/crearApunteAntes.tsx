import { Dialog } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";

import "./stylesCosa.css";

const OtraCosa = () => (
  <div className="page-shell">
    <section className="glass-panel form-shell">
      <span className="section-kicker">Dialog preview</span>
      <h2 className="page-section-title">Accion modal con una apariencia mas actual.</h2>
      <p className="section-copy">Esta vista auxiliar ahora comparte la misma linea visual que el resto del frontend.</p>

      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button className="cta-button" type="button">
            Crear apunte
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="DialogOverlay" />
          <Dialog.Content className="DialogContent dialog-surface">
            <Dialog.Title className="DialogTitle">Crear apunte</Dialog.Title>
            <Dialog.Description className="DialogDescription">
              Ingresa la informacion necesaria para generar un nuevo punto de referencia.
            </Dialog.Description>
            <fieldset className="Fieldset">
              <label className="Label" htmlFor="name">
                Titulo
              </label>
              <input className="Input dialog-input" id="tituloApunte" defaultValue="Ej: Prueba 03 de abril" />
            </fieldset>
            <div style={{ display: "flex", marginTop: 25, justifyContent: "flex-end" }}>
              <Dialog.Close asChild>
                <button className="cta-button" type="button">
                  Crear
                </button>
              </Dialog.Close>
            </div>
            <Dialog.Close asChild>
              <button className="IconButton action-icon-button" aria-label="Close" type="button">
                <Cross2Icon />
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  </div>
);

export default OtraCosa;
