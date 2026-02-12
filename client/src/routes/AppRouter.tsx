import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../features/landing/pages/LandingPage";
import NotFound from "../features/misc/pages/NotFound"; // Ajustá la ruta si dejaste NotFound en otro lado

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta principal de Hidrosolar */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Ruta 404 por si escriben mal la URL */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;