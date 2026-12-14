import { Route, Routes } from "react-router";
import LayoutApp from "../layout/LayoutApp";
import HomeScreen from "../views/HomeScreen";
import NotFoundScreen from "../views/NotFoundScreen";
import LoginAdminScreen from "../views/LoginAdminScreen";
import AdminScreen from "../views/AdminScreen";
import ProtectedAdminRoutes from"./ProtectedAdminRoutes";

const PrimaryRoutes = () => {
  return (
    <div>
                                    
        <Routes>                                           
          {/* Las Rutas */}                                
          <Route path="/" element={<LayoutApp />}>         
            <Route index element={<HomeScreen />} />       
            <Route path="*" element={<NotFoundScreen />} />
            <Route path="admin/login" element={<LoginAdminScreen/>} />

           <Route
            path="admin"
            element={
              <ProtectedAdminRoutes>
                <AdminScreen />
              </ProtectedAdminRoutes>
            }
          />

          </Route>                                         
        </Routes>                                          
                                        
      
    </div>
  );
};

export default PrimaryRoutes;
