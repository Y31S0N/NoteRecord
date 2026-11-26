import React, { useState } from "react";
import { toast } from "react-toastify";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

interface FormularioApunteProps {
  onCreate?: () => void;
}

const FormularioApunte: React.FC<FormularioApunteProps> = ({ onCreate }) => {
  const [formData, setFormData] = useState({
    titulo_apunte: "",
  });

  const handleInputChange = (event: React.FormEvent<HTMLInputElement>) => {
    const target = event.currentTarget;
    const { name, value } = target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (formData.titulo_apunte.trim() === "") {
      toast.error("El titulo del apunte es requerido");
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("titulo", formData.titulo_apunte);

    toast.success("Formulario listo para integrarse con el backend");
    onCreate?.();
  };

  return (
    <div className="page-shell">
      <section className="form-shell">
        <Card className="glass-panel">
          <CardHeader>
            <span className="section-kicker">Nuevo apunte</span>
            <CardTitle>Crear un apunte</CardTitle>
            <CardDescription>
              Esta vista se alineo con la nueva interfaz para que el flujo de formularios tambien se vea moderno y
              consistente.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="titulo_apunte">Titulo del apunte</Label>
                <Input
                  className="input-shell"
                  type="text"
                  id="titulo_apunte"
                  placeholder="Ingresa el titulo del apunte"
                  name="titulo_apunte"
                  value={formData.titulo_apunte}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full cta-button" type="submit">
                Crear
              </Button>
            </CardFooter>
          </form>
        </Card>
      </section>
    </div>
  );
};

export default FormularioApunte;
