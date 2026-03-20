import { BrowserRouter, Routes, Route } from "react-router-dom";
import AcceuilPage from "./pages/AcceuilPage";
import AproposPage from "./pages/AproposPage";
import ServicesPage from "./pages/ServicesPage";
import RealisationsPage from "./pages/RealisationsPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AcceuilPage />} />
        <Route path="/apropos" element={<AproposPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/realisations" element={<RealisationsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;