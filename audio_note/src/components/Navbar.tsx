import { Headphones, LogOut } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

const getNavClassName = ({ isActive }: { isActive: boolean }) =>
  `navbar-link${isActive ? " active" : ""}`;

export default function NavBar() {
  const { token, logout } = useAuth();

  return (
    <nav className="navbar-shell">
      <Link className="navbar-brand" to="/">
        <span className="navbar-brand-mark">
          <Headphones size={18} />
        </span>
        <span>Record Note</span>
      </Link>

      <div className="navbar-links">
        <NavLink className={getNavClassName} to="/">
          Inicio
        </NavLink>
        <NavLink className={getNavClassName} to="/somos">
          Somos
        </NavLink>
        {token ? (
          <>
            <NavLink className={getNavClassName} to="/audios">
              Mis audios
            </NavLink>
            <button className="navbar-link" type="button" onClick={logout}>
              <LogOut size={16} />
              <span>Salir</span>
            </button>
          </>
        ) : (
          <NavLink className={`${getNavClassName({ isActive: false })} navbar-link-cta`} to="/login">
            Ingresar
          </NavLink>
        )}
      </div>
    </nav>
  );
}
