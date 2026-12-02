type SectionLabelProps = {
  number?: string;
  children: React.ReactNode;
  className?: string;
};

/** Section label: number in accent, a short rule, the title in muted. */
export function SectionLabel({ number, children, className }: SectionLabelProps) {
  return (
    <p className={`section-label ${className ?? ""}`}>
      {number && (
        <>
          <b>{number}</b>
          <i aria-hidden="true" />
        </>
      )}
      <span>{children}</span>
    </p>
  );
}
