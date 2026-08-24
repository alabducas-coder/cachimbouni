import { useCountUp } from "../../hooks/useCountUp";
import { useInView } from "../../hooks/useInView";

type Props = {
  value: number;
  suffix?: string;
  label: string;
};

export const Stat = ({ value, suffix = "", label }: Props) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const count = useCountUp(value, inView);

  return (
    <div ref={ref} className="stat">
      <strong>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
};
