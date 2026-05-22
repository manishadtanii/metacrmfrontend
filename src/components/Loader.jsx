import './Loader.css';

/**
 * Spinner — Rotating ring loader
 * @param {'sm'|'md'|'lg'} size
 */
export function Spinner({ size = 'md' }) {
  const sizeClass = size !== 'md' ? ` loader-spinner__ring--${size}` : '';
  return (
    <div className="loader-spinner">
      <div className={`loader-spinner__ring${sizeClass}`} />
    </div>
  );
}

/**
 * PulsingDots — Three pulsing dots
 */
export function PulsingDots() {
  return (
    <div className="loader-dots">
      <span className="loader-dots__dot" />
      <span className="loader-dots__dot" />
      <span className="loader-dots__dot" />
    </div>
  );
}

/**
 * FullPageLoader — Covers entire viewport with spinner
 * @param {string} text — Optional loading text
 */
export function FullPageLoader({ text = 'Loading…' }) {
  return (
    <div className="loader-fullpage">
      <Spinner size="lg" />
      {text && <span className="loader-fullpage__text">{text}</span>}
    </div>
  );
}

/**
 * InlineLoader — Small inline spinner with optional text
 */
export function InlineLoader({ text = 'Loading…' }) {
  return (
    <div className="loader-inline">
      <Spinner size="sm" />
      {text && <span className="loader-inline__text">{text}</span>}
    </div>
  );
}

/**
 * Skeleton — Shimmer placeholder block
 * @param {'text'|'text-sm'|'heading'|'circle'|'card'|'row'} variant
 * @param {number} count — How many skeleton blocks to render
 * @param {object} style — Additional inline styles (e.g. width override)
 */
export function Skeleton({ variant = 'text', count = 1, style }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={`skeleton skeleton--${variant}`} style={style} />
      ))}
    </>
  );
}

/**
 * SkeletonRow — Table row skeleton (multiple columns)
 */
export function SkeletonRow({ columns = 6 }) {
  return (
    <tr className="skeleton-table-row">
      {Array.from({ length: columns }, (_, i) => (
        <td key={i} style={{ padding: '0.75rem 1rem' }}>
          <div
            className="skeleton skeleton--text"
            style={{ width: `${50 + Math.random() * 40}%` }}
          />
        </td>
      ))}
    </tr>
  );
}

// Default export for convenience
export default Spinner;
