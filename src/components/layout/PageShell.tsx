import type { ReactNode } from "react";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Aurora } from "../effects/Aurora";
import { Reveal } from "../effects/Reveal";

type Props = {
  kicker: string;
  title: string;
  lead: string;
  children: ReactNode;
  image?: string;
  documentTitle?: string;
};

export const PageShell = ({
  kicker,
  title,
  lead,
  children,
  image,
  documentTitle,
}: Props) => {
  useDocumentTitle(documentTitle ?? `${title} — Cachimbouni`);

  return (
    <main className="page">
      <section className="page-hero">
        <Aurora />
        {image ? (
          <div className="page-hero-media" aria-hidden="true">
            <img src={image} alt="" />
          </div>
        ) : null}
        <div className="container">
          <Reveal>
            <p className="kicker">{kicker}</p>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
          </Reveal>
        </div>
      </section>
      {children}
    </main>
  );
};
