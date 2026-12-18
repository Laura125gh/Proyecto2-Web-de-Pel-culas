import { useState } from "react";
import { useNavigate } from "react-router";

const pelis = [
    "Joker", "El Padrino", "Parásitos", "Interestelar", "Forrest Gump",
    "John Wick 4", "Avengers: Endgame", "Duro de Matar", "Mad Max: Furia en el Camino", "Misión Imposible",
    "Son Como Niños", "¿Qué Pasó Ayer?", "Shrek", "Mi Pobre Angelito", "El Juego de la Muerte",
    "El Conjuro", "It", "Un Lugar en Silencio", "La Monja", "El Exorcista"
];

const NavBarApp = () => {
    const navigate = useNavigate();
    const [busqueda, setBusqueda] = useState("");
    // menu para que este abierto o cerrado               
    const [menuAbierto, setMenuAbierto] = useState(false);


    const resultados = busqueda.trim() === ""
        ? []
        : pelis.filter((peli) =>
            peli.toLowerCase().includes(busqueda.toLowerCase())
        );




    return (
        <nav className="w-full bg-slate-950 border-b border-white/10 sticky top-0 z-50">
            <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-3 flex items-center justify-between gap-4">

                {/* Logo */}
                <a
                    href="/"
                    onClick={(e) => { e.preventDefault(); navigate("/"); }}
                    className="text-2xl sm:text-3xl font-black tracking-wide text-red-600 shrink-0"
                >
                    MOVIE<span className="text-white">ZONE</span>
                </a>

                {/* Buscador - Franja azul */}
                <div className="relative flex-1 max-w-sm ml-2 sm:ml-4 mr-auto">
                    <div className="flex items-center gap-2 bg-[#060D19] border border-blue-400/30 rounded-full px-3 sm:px-4 py-2 shadow-lg w-full max-w-md">
                        <i className="bi bi-search text-blue-300/70 text-lg"></i>

                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar películas y series"
                            className="w-full min-w-0 bg-transparent outline-none text-white text-sm sm:text-base placeholder:text-blue-200/60"
                        />
                    </div>

                    {/* Resultados */}
                    {resultados.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg overflow-hidden z-50">
                            {resultados.map((peli) => (
                                <button
                                    key={peli}
                                    onClick={() => { setBusqueda(""); navigate("/404"); }}
                                    className="w-full text-left px-4 py-2.5 text-sm text-black hover:bg-gray-100"
                                >
                                    🎬 {peli}
                                </button>
                            ))}
                        </div>
                    )}
                    {busqueda.trim() !== "" && resultados.length === 0 && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg px-4 py-2.5 text-sm text-gray-600 z-50">
                            No se encontró "{busqueda}"
                        </div>
                    )}
                </div>

              
                {/* Inicio + Películas + Adm */}
                <div className="hidden md:flex items-center gap-2 shrink-0">
                    <button
                        onClick={() => navigate("/")}
                        className="text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-white/10"
                    >
                        Inicio
                    </button>
                    <button
                        onClick={() => navigate("/")}
                        className="text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-white/10"
                    >
                        Películas
                    </button>
                    <button
                        onClick={() => navigate("/admin")}
                        className="text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-white/10"
                    >
                        Adm
                    </button>
                </div>

                {/* Botón hamburguesa */}
                <button
                    onClick={() => setMenuAbierto(!menuAbierto)}
                    className="md:hidden text-white text-2xl"
                >
                    <i className="bi bi-list"></i>
                </button>

                {/* Menú desplegable */}
                {menuAbierto && (
                    <div className="absolute right-3 top-14 w-40 bg-slate-900 border border-white/10 rounded-xl shadow-lg p-2 flex flex-col md:hidden">

                        <button onClick={() => {
                            navigate("/");
                            setMenuAbierto(false);

                        }} className="text-white text-left px-4 py-3 rounded-lg hover:bg-white/10"
                        >
                            Inicio
                        </button>

                        <button onClick={() => {
                            navigate("/");
                            setMenuAbierto(false);
                        }} className="text-white text-left px-4 py-3 rounded-lg hover:bg-white/10">
                            Películas
                        </button>

                        <button onClick={() => {
                            navigate("/admin");
                            setMenuAbierto(false);
                        }} className="text-white text-left px-4 py-3 rounded-lg hover:bg-white/10">
                            Adm
                        </button>
                    </div>
                )}

            </div>
        </nav>
    );
};

export default NavBarApp;