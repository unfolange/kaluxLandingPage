type FrameProps = {
  id?: string;
  className?: string;
  colClassName?: string;
  children: React.ReactNode;
};

/**
 * A section of the framed page: a full-width rule on top, and the content
 * column with its edge rules and a "+" at each top corner.
 */
export function Frame({ id, className, colClassName, children }: FrameProps) {
  return (
    <section id={id} className={`frame ${className ?? ""}`}>
      <div className={`frame-col ${colClassName ?? ""}`}>{children}</div>
    </section>
  );
}
