import { BrowserRouter, Routes, Route } from "react-router";
import HomeScreen from "./views/HomeScreen";
import NotFoundScreen from "./views/NotFoundScreen";
import LayoutApp from "./layout/LayoutApp";
import AboutScreen from "./views/AboutScreen";
import AdminScreen from "./views/AdminScreen";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Las Rutas */}

          <Route path="/" element={<LayoutApp />}>

            <Route index element={<HomeScreen />} />
            <Route path="*" element={<NotFoundScreen />} />
            <Route path="about" element={<AboutScreen/>} />
            <Route path="Admin" element={<AdminScreen/>} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;