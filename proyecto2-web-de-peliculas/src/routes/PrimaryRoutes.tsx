import { Route, Routes, useParams, Link, useNavigate } from "react-router";
import LayoutApp from "../layout/LayoutApp";
import HomeScreen from "../views/HomeScreen";
import PeliculasScreen from "../views/PeliculasScreen";
import NotFoundScreen from "../views/NotFoundScreen";
import LoginAdminScreen from "../views/LoginAdminScreen";
import AdminScreen from "../views/AdminScreen";
import ProtectedAdminRoutes from "./ProtectedAdminRoutes";
import { peliculas } from "../data/peliculas";

function MovieDetailScreen() {
  const navigate = useNavigate();
  const { codigo } = useParams();
  const guardadas = JSON.parse(localStorage.getItem("movies") || "[]");
  const todas = guardadas.length > 0 ? guardadas : peliculas;
  const peli = todas.find((p: any) => String(p.codigo) === String(codigo));
  if (!peli) return <p className="p-10 text-white">No se encontró. <Link to="/" className="underline">Volver</Link></p>;
  return (
    <div className="min-h-screen bg-[#0b1220] text-white relative overflow-hidden">
      <img src={peli.imagen} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/60 to-transparent" />
      <div className="relative p-6 md:p-12 max-w-6xl mx-auto">
        <Link to="/" className="bg-white text-black px-4 py-2 rounded-full font-bold">← Volver</Link>
        <div className="flex flex-col md:flex-row gap-8 mt-10">
          <img src={peli.imagen} alt={peli.nombre} className="w-[220px] rounded-xl shadow-2xl" />
          <div>
            <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">{peli.categoria}</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4">{peli.nombre}</h1>
            <p className="text-gray-200 mt-4 text-lg leading-relaxed max-w-2xl">{peli.descripcion}</p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => navigate("/404")}
                className="bg-cyan-400 text-black font-bold px-5 py-2 rounded-lg"
              >
                ▶ Ver Subtitulada
              </button>

              <button
                onClick={() => navigate("/404")}
                className="bg-cyan-400 text-black font-bold px-5 py-2 rounded-lg"
              >
                ▶ Ver Latino
              </button>

            </div>
            <p className="text-sm text-gray-300 mt-3">Código: {peli.codigo}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const PrimaryRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LayoutApp />}>
        <Route index element={<HomeScreen />} />
        <Route path="peliculas" element={<PeliculasScreen />} />
        <Route path="pelicula/:codigo" element={<MovieDetailScreen />} />
        <Route path="admin/login" element={<LoginAdminScreen />} />
        <Route
          path="admin"
          element={
            <ProtectedAdminRoutes>
              <AdminScreen />
            </ProtectedAdminRoutes>
          }
        />
        <Route path="*" element={<NotFoundScreen />} />
      </Route>
    </Routes>
  );
};

export default PrimaryRoutes;