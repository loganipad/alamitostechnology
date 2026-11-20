// The logo is the palm tree emoji. It renders in the visitor's own emoji
// font, so do not replace it with a drawn tree.
export default function Mark({ className = '', title = 'Alamitos Technology' }) {
  const labelled = Boolean(title);
  return (
    <span
      className={className ? `mark ${className}` : 'mark'}
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      🌴
    </span>
  );
}
