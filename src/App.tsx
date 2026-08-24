import { useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CustomCursor } from "./components/effects/CustomCursor";
import { Grain } from "./components/effects/Grain";
import { Preloader } from "./components/effects/Preloader";
import { ScrollProgress } from "./components/effects/ScrollProgress";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Comunidad } from "./pages/Comunidad";
import { Contacto } from "./pages/Contacto";
import { CursoDetalle } from "./pages/CursoDetalle";
import { Cursos } from "./pages/Cursos";
import { Examenes } from "./pages/Examenes";
import { Simulacro } from "./pages/Simulacro";
import { Home } from "./pages/Home";
import { LibroDetalle } from "./pages/LibroDetalle";
import { Libros } from "./pages/Libros";
import { Nosotros } from "./pages/Nosotros";
import { NotFound } from "./pages/NotFound";
import { Plan } from "./pages/Plan";
import { Recursos } from "./pages/Recursos";
import { TemaTeoria } from "./pages/TemaTeoria";
import { Teoria } from "./pages/Teoria";
import { useEffect } from "react";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
};

export const App = () => {
  const [ready, setReady] = useState(false);

  return (
    <div className="site">
      {!ready ? <Preloader onDone={() => setReady(true)} /> : null}
      <Grain />
      <CustomCursor />
      <ScrollProgress />
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <ScrollToTop />
      <div id="contenido">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recursos" element={<Recursos />} />
          <Route path="/libros" element={<Libros />} />
          <Route path="/libros/:slug" element={<LibroDetalle />} />
          <Route path="/teoria" element={<Teoria />} />
          <Route path="/teoria/:slug" element={<TemaTeoria />} />
          <Route path="/examenes" element={<Examenes />} />
          <Route path="/examenes/:id" element={<Simulacro />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/cursos/:slug" element={<CursoDetalle />} />
          <Route path="/comunidad" element={<Comunidad />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};
