// componente de orden superior, le tengo que poner el componente al que quiero proteger 


import { useContext } from "react";
import { Navigate } from "react-router";
import { UserContext } from "../context/UserContext";

const ProtectedRoutes = ({ children }) => {
    const { user } = useContext(UserContext);

    if (!user || user.rol !== "admin") {
        return <Navigate to="/admin/login" />;
    }

    return children;
};

export default ProtectedRoutes;







