import { Link } from "react-router";
import { peliculas } from "../data/peliculas";

const PeliculasScreen = () => {
    const guardadas = JSON.parse(localStorage.getItem("movies") || "[]");
    const todas = guardadas.length > 0 ? guardadas : peliculas;

    return (
        <div className="min-h-screen bg-[#0b1220] text-white px-5 sm:px-8 md:px-10 py-8">
            <h1 className="text-3xl md:text-4xl font-black">Películas</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
                {todas.map((peli: any) => (
                    <Link key={peli.codigo} to={`/pelicula/${peli.codigo}`} className="bg-slate-900 rounded-xl overflow-hidden hover:scale-105 transition">
                        <img src={peli.imagen} alt={peli.nombre} className="w-full h-64 object-cover" />
                        <div className="p-3">
                            <p className="font-bold text-sm">{peli.nombre}</p>
                            <p className="text-xs text-gray-400 mt-1">{peli.categoria}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default PeliculasScreen;