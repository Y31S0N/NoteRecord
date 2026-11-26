import { Outlet } from "react-router-dom";

import NavBar from "@/components/Navbar";

export default function MainLayout() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
