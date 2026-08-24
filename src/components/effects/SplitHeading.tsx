import { useInView } from "../../hooks/useInView";

type Props = {
  text: string;
  className?: string;
};

export const SplitHeading = ({ text, className }: Props) => {
  const { ref, inView } = useInView<HTMLHeadingElement>({ threshold: 0.35 });
  const words = text.split(" ");

  return (
    <h2 ref={ref} className={`split-heading display ${className ?? ""}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="split-word">
          <span
            style={{
              transform: inView ? "translateY(0)" : "translateY(110%)",
              transitionDelay: `${index * 55}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </h2>
  );
};
