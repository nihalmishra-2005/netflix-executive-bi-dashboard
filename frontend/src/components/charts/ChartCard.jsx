import GlassCard from "../ui/GlassCard";
import LoadingSkeleton from "../ui/LoadingSkeleton";
import SectionHeader from "../ui/SectionHeader";
import { FiAlertTriangle } from "react-icons/fi";

/**
 * ChartCard — wraps every chart with consistent header, loading skeleton,
 * and error/empty states so individual chart components only worry about
 * rendering the Recharts visualization itself.
 */
export default function ChartCard({ title, eyebrow, description, loading, error, isEmpty, height = 300, children, className = "" }) {
  if (loading) return <LoadingSkeleton variant="chart" className={className} />;

  return (
    <GlassCard className={`p-5 ${className}`}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      {error ? (
        <div
          className="flex flex-col items-center justify-center gap-2 text-center"
          style={{ height, color: "var(--color-text-secondary)" }}
        >
          <FiAlertTriangle className="text-xl" style={{ color: "var(--color-signal-rose)" }} />
          <p className="text-sm">Couldn't load this chart. {error}</p>
        </div>
      ) : isEmpty ? (
        <div
          className="flex items-center justify-center"
          style={{ height, color: "var(--color-text-tertiary)" }}
        >
          <p className="text-sm">No data matches the current filters.</p>
        </div>
      ) : (
        <div style={{ height }}>{children}</div>
      )}
    </GlassCard>
  );
}
