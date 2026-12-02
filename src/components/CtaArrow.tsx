/** The circle at the end of a primary button: the Kaelux mark's chevron, pointing forward. */
export function CtaArrow() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
        <path d="M5 2.5 L11 8 L5 13.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
    </span>
  );
}
