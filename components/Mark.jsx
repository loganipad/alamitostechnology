// The logo is the drawn palm in public/palm-logo.png. It is sized at 1em so
// the font size on .brand-mark, .hero-sun, and .footer-mark sets how big it is.
export default function Mark({ className = '', title = 'Alamitos Technology' }) {
  const labelled = Boolean(title);
  return (
    <span
      className={className ? `mark ${className}` : 'mark'}
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <img
        src="/palm-logo.png"
        alt=""
        width="512"
        height="512"
        style={{ width: '1em', height: '1em', display: 'inline-block', verticalAlign: '-0.12em' }}
      />
    </span>
  );
}
