// Conectar CategorySlider con localStorage

import { useState, useEffect } from "react";
import type { Pelicula } from "../data/peliculas";



export function CategorySlider({ categoria }: { categoria: string }) {
// parecen las películas en Home
  // Su función es recuperar las películas guardadas 
  // en el navegador y mostrarlas según su categoría, 
  // siempre que estén publicadas.
  const [peliculas, setPeliculas] = useState<Pelicula[]>([]);

  useEffect(() => {
    const guardadas = localStorage.getItem("movies");

    if (guardadas) {
      setPeliculas(JSON.parse(guardadas));
    }
  }, []);

  const lista = peliculas.filter(
    (p) => p.categoria === categoria && p.publicado
  );



  const [seleccionada, setSeleccionada] = useState<any>(null);

  return (
    <div style={{ width: "100%", padding: "20px 16px", boxSizing: "border-box", background: "#060D19", overflow: "hidden" }}>
      <h2 style={{ color: "white", fontSize: "26px", marginBottom: "16px" }}>{categoria}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
        {lista.map((p) => (
          <div key={p.codigo} className="tarjeta-peli" style={{ cursor: "pointer" }} onClick={() => setSeleccionada(p)}>
            <img
              src={p.imagen}
              alt={p.nombre}
              style={{ width: "100%", height: "260px", objectFit: "cover", display: "block", borderRadius: "12px" }}
            />
            <h3 style={{ color: "white", fontSize: "14px", margin: "8px 0 0 0", textAlign: "center", lineHeight: "1.3" }}>{p.nombre}</h3>
          </div>
        ))}
      </div>

      {seleccionada && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 50, padding: "16px" }} onClick={() => setSeleccionada(null)}>
          <div style={{ background: "#0B1423", padding: "20px", borderRadius: "12px", maxWidth: "400px", width: "100%" }} onClick={(e) => e.stopPropagation()}>
            <img src={seleccionada.imagen} alt={seleccionada.nombre} style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "8px" }} />
            <h2 style={{ color: "white", marginTop: "12px" }}>{seleccionada.nombre}</h2>
            <p style={{ color: "#ccc", fontSize: "14px", lineHeight: "1.5" }}>{seleccionada.descripcion}</p>
            <button onClick={() => setSeleccionada(null)} style={{ marginTop: "12px", background: "#DC2626", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", width: "100%", cursor: "pointer" }}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}