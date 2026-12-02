import { Link } from 'react-router-dom';

/**
 * Reusable Gooey Liquid Blob Button.
 * Supports React Router `to`, external `href`, or standard `<button>` props.
 */
export default function BlobButton({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  disabled = false,
  type = 'button',
  ...rest
}) {
  const variantClass =
    variant === 'outline' ? 'blob-btn--outline' : 'blob-btn--primary';
  const combinedClass = `blob-btn ${variantClass} ${className}`.trim();

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
      <span className="blob-btn__inner" aria-hidden="true">
        <span className="blob-btn__blobs">
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClass} {...rest}>
        {innerContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClass} {...rest}>
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={combinedClass}
      {...rest}
    >
      {innerContent}
    </button>
  );
}
