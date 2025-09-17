import { useState, useRef } from "react";

const TAM_MB_MAX = 3;

export default function CargaImagen() {
  const [preview, setPreview] = useState(null);
  const [meta, setMeta] = useState(null); // nombre y tamaño
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const limpiar = () => {
    setPreview(null);
    setMeta(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const manejarArchivo = (e) => {
    setError("");
    setPreview(null);
    setMeta(null);

    const file = e.target.files?.[0];
    if (!file) return;

    // 1) Tipo
    if (!file.type || !file.type.startsWith("image/")) {
      setError("El archivo seleccionado no es una imagen válida (MIME).");
      return;
    }

    // 2) Tamaño
    const mb = file.size / (1024 * 1024);
    if (mb > TAM_MB_MAX) {
      setError(`La imagen supera ${TAM_MB_MAX} MB (${mb.toFixed(2)} MB).`);
      return;
    }

    // 3) Previsualización + meta
    const url = URL.createObjectURL(file);
    setMeta({ nombre: file.name, peso: `${mb.toFixed(2)} MB` });
    setPreview(url);
  };

  return (
    <div className="card">
      <h2>Subir imagen</h2>

      <div className="u-row">
        <input
          ref={inputRef}
          className="input"
          type="file"
          accept="image/*"
          onChange={manejarArchivo}
          aria-label="Seleccionar imagen"
        />
        <div>
          <button className="btn" onClick={limpiar} type="button">Limpiar</button>
        </div>
        <p className="meta">Formatos sugeridos: PNG / JPG / JPEG / WEBP. Límite: {TAM_MB_MAX} MB.</p>
      </div>

      {error && <p className="error">{error}</p>}

      {preview && (
        <div className="preview">
          <img src={preview} alt="Vista previa" />
          <div className="caption">
            {meta?.nombre} — {meta?.peso}
          </div>
        </div>
      )}
    </div>
  );
}