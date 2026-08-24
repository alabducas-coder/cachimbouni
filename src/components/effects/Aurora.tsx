type Props = {
  variant?: "hero" | "page";
};

export const Aurora = ({ variant = "page" }: Props) => {
  return (
    <div className={`aurora aurora-${variant}`} aria-hidden="true">
      <span className="aurora-blob aurora-a" />
      <span className="aurora-blob aurora-b" />
      <span className="aurora-blob aurora-c" />
    </div>
  );
};
