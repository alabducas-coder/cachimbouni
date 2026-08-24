import { Link } from "react-router-dom";
import { UniSeal } from "./UniSeal";

type Props = {
  compact?: boolean;
};

export const Wordmark = ({ compact }: Props) => {
  return (
    <Link to="/" className={`wordmark ${compact ? "is-compact" : ""}`}>
      <UniSeal className="wordmark-seal" />
      <span className="wordmark-copy">
        <strong>Cachimbouni</strong>
        <small>Universidad Nacional de Ingeniería</small>
      </span>
    </Link>
  );
};
