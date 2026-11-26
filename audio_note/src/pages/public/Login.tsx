import { GoogleLogin } from "@react-oauth/google";
import { LogIn, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSuccess = async (credentialResponse: any) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: credentialResponse.credential,
        }),
      });

      const data = await res.json();

      login(data.token);
      navigate("/audios");
    } catch (error) {
      console.error("Error en login:", error);
    }
  };

  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="section-kicker">
          <LogIn size={16} />
          Acceso
        </span>
        <h1 className="section-title">Entra y sigue trabajando donde lo dejaste.</h1>
        <p className="section-copy">
          El inicio de sesión quedó más limpio y enfocado. Ingresa con Google para abrir tu biblioteca y gestionar
          audios desde una experiencia privada.
        </p>
      </section>

      <section className="login-shell glass-panel">
        <span className="section-kicker">
          <ShieldCheck size={16} />
          Inicio seguro
        </span>
        <h2 className="page-section-title">Iniciar sesión</h2>
        <p className="section-copy">
          Autenticación simple, directa y lista para llevarte a tus audios apenas se valide la cuenta.
        </p>

        <div className="section-actions">
          <GoogleLogin
            theme="filled_blue"
            size="large"
            shape="pill"
            text="signin_with"
            onSuccess={handleSuccess}
            onError={() => console.log("Login Failed")}
          />
        </div>
      </section>
    </div>
  );
}
