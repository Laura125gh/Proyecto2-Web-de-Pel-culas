import { BrowserRouter, Routes, Route } from "react-router";
import PrimaryRoutes from "./routes/PrimaryRoutes";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Las Rutas */}

          <Route path="/*" element={<PrimaryRoutes />}/>

        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;