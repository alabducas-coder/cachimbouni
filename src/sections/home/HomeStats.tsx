import { homeStats } from "../../data/stats";
import { Stat } from "../../components/ui/Stat";

export const HomeStats = () => {
  return (
    <section className="home-stats">
      <div className="container-wide home-stats-grid">
        {homeStats.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
};
