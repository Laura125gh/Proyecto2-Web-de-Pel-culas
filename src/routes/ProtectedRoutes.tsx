// componente de orden superior, le tengo que poner el componente al que quiero proteger 


import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router";
import { UserContext } from "../context/UserContext";

interface Props {
    children:ReactNode;

}


const ProtectedRoutes = ({ children }: Props) => {
    const { user } = useContext(UserContext)!;

    if (!user || user.rol !== "admin") {
        return <Navigate to="/admin/login" />;
    }

    return children;
};

export default ProtectedRoutes;







