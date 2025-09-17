import "./App.css";
import CargaImagen from "./componentes/CargaImagen";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="container">
          <h1>TP React – Subir Imagen con File API</h1>
        </div>
      </header>

      <main className="container">
        <CargaImagen />
      </main>

      <footer className="footer">
        © 2025 – Nahuel Peñalba
      </footer>
    </>
  );
}