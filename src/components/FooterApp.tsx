
const FooterApp = () => {
  return (
    <footer className="w-full bg-slate-950 text-white mt-auto">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Contenido del footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {/* Logo */}
          <div className="flex flex-col gap-3">
            <div>
              <span className="text-2xl font-extrabold tracking-wider text-red-500">
                MOVIE
              </span>
              <span className="text-2xl font-extrabold tracking-wider">
                ZONE
              </span>
            </div>

            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              Descubrí películas, explorá recomendaciones y encontrá
              tu próxima historia favorita.
            </p>
          </div>

          {/* Redes sociales */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-red-500">
              Redes Sociales
            </h3>

            <ul className="flex flex-col gap-3 text-gray-300 text-sm">
              <li>
                <a href="#" className="flex items-center gap-3 hover:text-red-500 transition-colors">
                  <i className="bi bi-instagram text-xl"></i>
                  Instagram
                </a>
              </li>

              <li>
                <a href="#" className="flex items-center gap-3 hover:text-red-500 transition-colors">
                  <i className="bi bi-twitter-x text-xl"></i>
                  X
                </a>
              </li>

              <li>
                <a href="#" className="flex items-center gap-3 hover:text-red-500 transition-colors">
                  <i className="bi bi-facebook text-xl"></i>
                  Facebook
                </a>
              </li>

              <li>
                <a href="#" className="flex items-center gap-3 hover:text-red-500 transition-colors">
                  <i className="bi bi-youtube text-xl"></i>
                  YouTube
                </a>
              </li>
            </ul>
          </div>

          {/* Legales */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-red-500">
              Legales
            </h3>

            <ul className="flex flex-col gap-3 text-gray-300 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Política de Privacidad
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Términos de Servicio
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Separador y copyright */}
        <div className="border-t border-slate-800 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()}
            <span className="text-red-500 font-semibold"> MOVIE ZONE </span>
            - Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default FooterApp;
