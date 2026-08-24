import { FormEvent, useState } from "react";
import { PageShell } from "../components/layout/PageShell";

export const Contacto = () => {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <PageShell
      kicker="Escribe"
      title="Cuéntanos en qué tramo estás."
      lead="Diagnóstico, duda de temario, ganas de abrir un círculo en tu distrito. Respondemos como se estudia: con claridad y sin humo."
      image="/images/lima-dusk.jpg"
    >
      <section className="section">
        <div className="container split">
          <form className="contact-form" onSubmit={onSubmit}>
            <label>
              Nombre
              <input name="name" required placeholder="Tu nombre" />
            </label>
            <label>
              Correo
              <input type="email" name="email" required placeholder="tu@correo.pe" />
            </label>
            <label>
              Tramo
              <select name="stage" defaultValue="cimientos">
                <option value="diagnostico">Empiezo ahora</option>
                <option value="cimientos">Cimientos</option>
                <option value="oficio">Oficio</option>
                <option value="filo">Filo de examen</option>
                <option value="docente">Soy docente / voluntario</option>
              </select>
            </label>
            <label>
              Mensaje
              <textarea
                name="message"
                rows={6}
                required
                placeholder="Qué necesitas, con honestidad."
              />
            </label>
            <button className="btn btn-brass" type="submit">
              {sent ? "Recibido. Gracias." : "Enviar a la casa"}
            </button>
            {sent ? (
              <p className="muted">
                Este formulario vive en el cliente. En una versión con servidor
                llegaría al equipo. Mientras tanto, empieza por el plan.
              </p>
            ) : null}
          </form>
          <aside className="card">
            <div className="card-body">
              <p className="tag">Casa</p>
              <h3>Lima · Rímac en el horizonte</h3>
              <p className="muted">
                Cachimbouni opera en línea y en círculos presenciales. El campus
                de la UNI queda al otro lado del río, no de un paywall.
              </p>
              <p style={{ marginTop: 18 }}>
                hola@cachimbouni.pe
                <br />
                Martes a sábado
              </p>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
};
