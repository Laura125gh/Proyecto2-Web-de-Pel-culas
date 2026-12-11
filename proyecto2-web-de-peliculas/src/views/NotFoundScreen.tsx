import { useNavigate } from "react-router";

const NotFoundScreen = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-[80vh] w-full bg-slate-900 flex items-center justify-center px-5 py-16">

      <div className="max-w-3xl w-full text-center">

        {/* Número de error */}
        <h1 className="text-8xl sm:text-9xl font-extrabold text-red-600 tracking-wider">
          404
        </h1>

        {/* Mensaje */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-4">
          ¡Ups! Página no encontrada
        </h2>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto mt-5 leading-relaxed">
          Parece que esta película se perdió en otra dimensión.
          La página que estás buscando no existe o fue movida.
        </p>

        {/* Botón para volver al inicio */}
        <button
          onClick={() => navigate("/")}
          className="mt-8 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300 shadow-lg shadow-red-600/20"
        >
          <i className="bi bi-house-door-fill mr-2"></i>
          Volver al inicio
        </button>

      </div>

    </section>
  );
};

export default NotFoundScreen;