import "./App.css";

import NavBar from "./components/Navbar";

function App() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <section className="page-hero">
          <span className="section-kicker">Frontend refresh</span>
          <h1 className="section-title">Record Note ahora tiene una base visual mucho más moderna.</h1>
          <p className="section-copy">
            Esta vista quedó alineada con el resto del frontend para evitar el layout genérico de Vite y mantener una
            sola identidad visual.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
