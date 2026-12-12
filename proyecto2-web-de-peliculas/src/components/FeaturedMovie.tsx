import { useNavigate } from "react-router";

const FeaturedMovie = () => {
    const navigate = useNavigate();

    return (
        <section className="w-full bg-slate-950">

            <div className="relative min-h-[420px] sm:min-h-[480px] md:min-h-[520px] lg:min-h-[580px] flex items-end overflow-hidden">

                {/* Imagen de fondo */}
                <img
                    src="https://images.openai.com/static-rsc-4/glrK0CCmIMNRbfAcCqpmjoPHF_8BL2nORJ5BjdBWW2GT3imrtps_PZ0XkM97LImzcfoeDCwtUEIVVli5z0vuHWTFJ0Fc2DsODAVixbE59MeNxAI8WWt7jvIrF0CPZ3IEwKD5iDM0P4gyO4M7OSXl8OD8GjLOc6qwi_fTEeM2J66hS8v2hsUk4aGbftmS1t8d?purpose=fullsize"
                    alt="Joker película destacada"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Degradado para mejorar la lectura */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>

                {/* Contenido */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-12 md:py-16">

                    <span className="inline-block bg-red-600 text-white text-xs sm:text-sm font-bold px-3 py-1 rounded mb-5">
                        ★ PELÍCULA DESTACADA
                    </span>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-wide">
                        JOKER
                    </h1>

                    <div className="flex flex-wrap items-center gap-3 mt-4 text-gray-400 text-sm sm:text-base">
                        <span>2019</span>
                        <span>•</span>
                        <span>Drama</span>
                        <span>•</span>
                        <span>Suspenso</span>
                        <span>•</span>
                        <span>2h 02min</span>
                    </div>

                    <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mt-5 leading-relaxed">
                        Arthur Fleck es un hombre ignorado por la sociedad
                        que, mientras lucha contra sus problemas personales,
                        comienza a transformarse en el icónico villano de Gotham.
                    </p>

                    <button
                        onClick={() => navigate("/404")}
                        className="mt-7 bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3 rounded-lg transition duration-300 shadow-lg shadow-red-600/20"
                    >
                        <i class="bi bi-caret-right-fill"></i> Reproducir
                    </button>

                </div>
            </div>
        </section>
    );
};

export default FeaturedMovie;