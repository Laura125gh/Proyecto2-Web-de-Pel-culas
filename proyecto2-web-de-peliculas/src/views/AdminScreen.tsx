import { useContext } from "react";
import { useNavigate } from "react-router";
import { UserContext } from "../context/UserContext";

const AdminScreen = () => {
    // para que cierre la sesión
    const { logOut } = useContext(UserContext);
    const navigate = useNavigate();

    const cerrarSesion = () => {
        logOut();
        navigate("/admin/login");
    };

    
    return (
    <div className="min-h-screen w-full bg-[#080F20] relative flex items-center justify-center px-4">

        <button
            onClick={cerrarSesion}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base font-semibold px-3 py-2 sm:px-5 sm:py-3 rounded-lg transition duration-300"
        >
            Cerrar sesión
        </button>

        <h1 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold text-center">
            Panel de Administración
        </h1>

    </div>
);
    
    
};

export default AdminScreen;





 







