export function LoadingGrid({ count = 3, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`loading-grid ${className}`} role="status" aria-label="Loading content">
      {Array.from({ length: count }, (_, index) => (
        <div className="loading-card card" aria-hidden="true" key={index}>
          <div className="skeleton-image" />
          <div className="skeleton-lines"><i /><i /><i /></div>
        </div>
      ))}
      <span className="visually-hidden">Loading…</span>
    </div>
  );
}
