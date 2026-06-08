/**
 * Typographic wordmark for "eLeVé Inmobiliaria".
 * The original design shipped a "VL" logo image; since the brand
 * was renamed there's no matching artwork yet, so this renders a
 * gold-gradient monogram + serif wordmark instead.
 */
export function Brand({ as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`nav-logo ${className}`.trim()}>
      <span className="mark" aria-hidden="true">e</span>
      <span className="word">eLe<em>V</em>é</span>
    </Tag>
  )
}
