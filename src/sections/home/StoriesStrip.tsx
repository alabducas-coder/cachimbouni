import { Link } from "react-router-dom";
import { stories } from "../../data/community";

export const StoriesStrip = () => {
  return (
    <section className="stories section">
      <div className="container-wide">
        <div className="section-head">
          <div>
            <p className="kicker">Voces</p>
            <h2 className="display">Quienes ya son cachimbos.</h2>
          </div>
          <Link to="/comunidad" className="btn btn-ghost">
            Entrar a la comunidad
          </Link>
        </div>
        <div className="stories-grid">
          {stories.map((story) => (
            <blockquote key={story.name} className="story-card">
              <p className="serif">“{story.quote}”</p>
              <footer>
                <strong>{story.name}</strong>
                <span>
                  {story.entered} · {story.faculty}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
