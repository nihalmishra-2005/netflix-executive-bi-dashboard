/**
 * LoadingSkeleton — pulse placeholder shown while chart/KPI data is in flight.
 * `variant` controls shape: "card" (KPI tile), "chart" (rectangular block), "text" (line).
 */
export default function LoadingSkeleton({ variant = "chart", className = "" }) {
  const base = "animate-pulse bg-white/5 rounded-xl";

  if (variant === "card") {
    return (
      <div className={`glass-panel rounded-2xl p-5 ${className}`}>
        <div className={`${base} h-3 w-20 mb-4`} />
        <div className={`${base} h-8 w-28`} />
      </div>
    );
  }

  if (variant === "text") {
    return <div className={`${base} h-4 w-full ${className}`} />;
  }

  // chart
  return (
    <div className={`glass-panel rounded-2xl p-5 ${className}`}>
      <div className={`${base} h-4 w-40 mb-6`} />
      <div className={`${base} w-full`} style={{ height: "260px" }} />
    </div>
  );
}
