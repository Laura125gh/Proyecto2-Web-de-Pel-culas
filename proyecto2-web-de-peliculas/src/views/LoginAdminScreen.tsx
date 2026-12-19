import { UserContext } from "../context/UserContext";
import { useContext, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";

const LoginAdminScreen = () => {
    // Verificamos que el contexto exista antes de utilizar la función logIn.
    const contexto = useContext(UserContext);

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // Verificamos que el contexto exista antes de utilizar la función logIn.
    if (!contexto) {
        throw new Error("LoginAdminScreen debe estar dentro de UserContextProvider");
    }

    const { logIn } = contexto;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const validar = logIn(correo, password);

        if (validar.ok) {
            navigate("/admin");
        } else {
            console.error(validar.message);
        }
    };

    return (
        <div className="min-h-screen bg-[#080F20] flex items-center justify-center px-4">

            <form
                className="bg-slate-900 border border-white/10 p-5 sm:p-7 md:p-8 rounded-2xl w-full max-w-sm sm:max-w-md mx-auto flex flex-col gap-5 sm:gap-6 shadow-2xl"
                onSubmit={handleSubmit}
            >
                <div className="text-center">
                    <div className="text-red-600 text-4xl sm:text-5xl mb-3">
                        <i className="bi bi-person-lock"></i>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-white">
                        Entrar como Admin
                    </h1>

                    <p className="text-gray-400 text-xs sm:text-sm mt-2">
                        Accedé al panel de administración de MovieZone
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-gray-300 text-sm font-semibold">
                        Correo electrónico
                    </label>

                    <input
                        type="text"
                        placeholder="admin@gmail.com"
                        className="w-full p-3 text-sm sm:text-base rounded-lg bg-slate-800 border border-slate-700 text-white outline-none focus:border-red-600 transition"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-gray-300 text-sm font-semibold">
                        Contraseña
                    </label>

                    <input
                        type="password"
                        placeholder="Ingresá tu contraseña"
                        className="w-full p-3 text-sm sm:text-base rounded-lg bg-slate-800 border border-slate-700 text-white outline-none focus:border-red-600 transition"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base p-3 rounded-lg transition duration-300 shadow-lg"
                >
                    Iniciar sesión
                    <i className="bi bi-arrow-right ml-2"></i>
                </button>

                <p className="text-gray-500 text-xs text-center">
                    <i className="bi bi-shield-lock mr-1"></i>
                    Acceso exclusivo para administradores
                </p>
            </form>

        </div>
    );
};

export default LoginAdminScreen;
