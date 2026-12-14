import { UserContext } from "../context/UserContext";
import { useContext } from "react";        
import { Navigate } from "react-router";          
                                                     
                                                     
const ProtectedAdminRoutes = ({children}) => {
    const{user}= useContext(UserContext)
    
        //   redirecciona al home                                                                            
        if (user?.rol === "admin") {      
            return children; 

        } else{
            return <Navigate to="/admin/login" />; 
            
        }                                        
                                                                                                                       

};

export default ProtectedAdminRoutes;
