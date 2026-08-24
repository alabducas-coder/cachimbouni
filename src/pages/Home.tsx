import { faculties } from "../data/stats";
import { subjects } from "../data/subjects";
import { HorizontalRail } from "../components/effects/HorizontalRail";
import { Marquee } from "../components/effects/Marquee";
import { ScrollExpand } from "../components/effects/ScrollExpand";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { BookShelf } from "../sections/home/BookShelf";
import { FinalCall } from "../sections/home/FinalCall";
import { Hero } from "../sections/home/Hero";
import { HomeStats } from "../sections/home/HomeStats";
import { Manifesto } from "../sections/home/Manifesto";
import { Pathways } from "../sections/home/Pathways";
import { StoriesStrip } from "../sections/home/StoriesStrip";

export const Home = () => {
  useDocumentTitle("Cachimbouni — Del colegio a la UNI");

  return (
    <main className="home">
      <Hero />
      <Marquee
        items={[
          "Universidad Nacional de Ingeniería",
          "Azul UNI",
          "Materiales libres",
          "Teoría sin paywall",
          "Exámenes de admisión",
          "CEPRE-UNI",
          "Rímac · Lima · Perú",
          ...faculties.map((item) => item.code),
        ]}
      />
      <ScrollExpand
        src="/images/campus-expand.jpg"
        title="El campus no es un mito."
        hint="Sigue bajando"
      >
        <div className="expand-caption">
          <p className="kicker">Desde 1876</p>
          <h3 className="display">La UNI se estudia. No se espera.</h3>
          <p>
            Cachimbouni reúne el oficio de ingresar: teoría clara, libros con
            criterio y el archivo de exámenes que la universidad ya escribió.
          </p>
        </div>
      </ScrollExpand>
      <Manifesto />
      <HomeStats />
      <HorizontalRail items={subjects} />
      <Pathways />
      <BookShelf />
      <StoriesStrip />
      <FinalCall />
    </main>
  );
};
