
import { peliculas } from "../data/peliculas";

export function CategorySlider({ categoria }: { categoria: string }) {
  const lista = peliculas.filter((p) => p.categoria === categoria && p.publicado);

  return (
    <div style={{ width: "100%", padding: "20px 40px", boxSizing: "border-box",background: "#060D19"}}>
      <h2 style={{ color: "white", fontSize: "26px", marginBottom: "16px" }}>{categoria}</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "16px",
        width: "100%",
      }}>
        {lista.map((p) => (
          <div key={p.codigo} className="tarjeta-peli" style={{  background: "#0B1423", borderRadius: "12px", overflow: "hidden", border: "1px solid #333" }}>
            <img
              src={p.imagen}
              alt={p.nombre}
              style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
            />
            <div style={{ padding: "12px" }}>
              <h3 style={{ color: "white", fontSize: "16px", margin: "0 0 8px 0" }}>{p.nombre}</h3>
              <p style={{ color: "white", fontSize: "13px", margin: 0, lineHeight: "1.4" }}>{p.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}