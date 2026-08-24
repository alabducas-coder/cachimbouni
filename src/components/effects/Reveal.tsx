import type { ReactNode } from "react";
import { useInView } from "../../hooks/useInView";
import { classNames } from "../../lib/format";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3 | 4 | 5;
  as?: "div" | "section" | "article" | "li" | "header";
};

export const Reveal = ({ children, className, delay, as = "div" }: Props) => {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={classNames(
        "reveal",
        delay && `reveal-delay-${delay}`,
        inView && "is-in",
        className,
      )}
    >
      {children}
    </Tag>
  );
};
