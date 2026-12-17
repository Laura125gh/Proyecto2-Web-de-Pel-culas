import { Link } from "react-router";

export default function MovieCard({ pelicula, peli, movie }: any) {
  const p = pelicula || peli || movie;
  if (!p) return null;

  return (
    <Link to={`/pelicula/${p.codigo}`} className="block shrink-0 w-[160px] md:w-[200px] group">
      <div className="rounded-xl overflow-hidden bg-[#1a2436] shadow-lg group-hover:scale-105 transition">
        <img
          src={p.imagen}
          alt={p.nombre}
          className="w-full h-[240px] md:h-[300px] object-cover"
        />
      </div>
      <h3 className="text-white font-bold mt-2 truncate">{p.nombre}</h3>
      <p className="text-gray-400 text-sm">{p.categoria}</p>
    </Link>
  );
}