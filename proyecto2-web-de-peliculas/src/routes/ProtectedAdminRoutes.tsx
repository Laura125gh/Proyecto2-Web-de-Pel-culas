import { UserContext } from "../context/UserContext";
import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router";


interface Props {
    children:ReactNode;
    
}

const ProtectedAdminRoutes = ({children}: Props) => {
    const { user } = useContext(UserContext)!;
    
        //   redirecciona al home                                                                            
        if (user?.rol === "admin") {      
            return children; 

        } else{
            return <Navigate to="/admin/login" />; 
            
        }                                        
                                                                                                                       

};

export default ProtectedAdminRoutes;
