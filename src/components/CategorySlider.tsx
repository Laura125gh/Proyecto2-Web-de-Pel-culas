import { useState } from "react";
import { useNavigate } from "react-router";
import { peliculas } from "../data/peliculas";

export function CategorySlider({ categoria }: { categoria: string }) {
  const navigate = useNavigate();
  const lista = peliculas.filter((p) => p.categoria === categoria && p.publicado);
  const [hover, setHover] = useState<any>(null);

  return (
    <div style={{ width: "100%", padding: "20px 16px", boxSizing: "border-box", background: "#060D19", overflow: "visible" }}>
      <h2 style={{ color: "white", fontSize: "26px", marginBottom: "16px" }}>{categoria}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full" style={{ overflow: "visible", alignItems: "start" }}>
        {lista.map((p) => {
          const estaHover = hover && hover.codigo === p.codigo;
          return (
            <div
              key={p.codigo}
              className="tarjeta-peli"
              style={{
                cursor: "pointer",
                position: "relative",
                overflow: "visible",
                borderRadius: "12px",
                transform: estaHover ? "scale(1.05)" : "scale(1)",
                transition: "transform 0.25s ease",
                zIndex: estaHover ? 20 : 1,
                background: "transparent",
                alignSelf: "start",
              }}
              onClick={() => navigate(`/pelicula/${p.codigo}`)}
              onMouseEnter={() => setHover(p)}
              onMouseLeave={() => setHover(null)}
            >
              <img
                src={p.imagen}
                alt={p.nombre}
                style={{ width: "100%", height: "260px", objectFit: "cover", display: "block", borderRadius: "12px" }}
              />
              <h3 style={{ color: "white", fontSize: "14px", margin: "8px 0 8px 0", textAlign: "center", lineHeight: "1.3" }}>{p.nombre}</h3>

              {estaHover && (
                <div style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  width: "280px",
                  background: "#101C2E",
                  borderRadius: "12px",
                  padding: "16px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.8)",
                  zIndex: 30,
                  pointerEvents: "none",
                  marginTop: "8px",
                }}>
                  <h3 style={{ color: "white", fontSize: "18px", margin: "0 0 6px 0", lineHeight: "1.2" }}>{p.nombre}</h3>
                  <p style={{ color: "#FBBF24", fontSize: "12px", margin: "0 0 8px 0" }}>{p.categoria}</p>
                  <p style={{ color: "#ccc", fontSize: "13px", lineHeight: "1.5", margin: "0 0 12px 0" }}>{p.descripcion}</p>
                  <div style={{ background: "#DC2626", color: "white", textAlign: "center", padding: "10px", borderRadius: "8px", fontSize: "13px", fontWeight: "bold" }}>▶️ Ver ahora</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}