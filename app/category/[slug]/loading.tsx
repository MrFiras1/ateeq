export default function Loading() {
  return (
    <main className="shell route-loading" aria-label="Loading products">
      <div className="loading-hero" />
      <div className="loading-grid">
        {Array.from({ length: 8 }).map((_, index) => <span key={index} />)}
      </div>
    </main>
  );
}
