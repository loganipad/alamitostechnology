// The approved mark ("R4, glitter column"): a sand half sun on a waterline
// with three tapering reflection bars. Geometry matches logo/alamitos-mark.svg
// in the brand folder exactly; only the waterline colour changes on dark
// grounds (reversed), where it takes the paper colour.
export default function Mark({ className = '', reversed = false, title = 'Alamitos Technology' }) {
  const line = reversed ? '#f8f6f1' : '#06333d';
  return (
    <svg
      className={className}
      viewBox="5 29 90 59"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <path fill="#e0a95f" d="M26,54 A24,24 0 0,1 74,54 Z" />
      <rect fill={line} x="6" y="54" width="88" height="6" rx="3" />
      <rect fill="#e0a95f" x="38" y="64" width="24" height="4.5" rx="2.25" />
      <rect fill="#e0a95f" x="40" y="73" width="20" height="4.5" rx="2.25" />
      <rect fill="#e0a95f" x="43" y="82" width="14" height="4.5" rx="2.25" />
    </svg>
  );
}
