import GlassCard from "./GlassCard";
import AnimatedCounter from "./AnimatedCounter";

const ACCENTS = {
  red: "var(--color-brand-red)",
  amber: "var(--color-signal-amber)",
  teal: "var(--color-signal-teal)",
  violet: "var(--color-signal-violet)",
};

/**
 * KPICard — one top-row metric tile. `value` can be numeric (animates)
 * or a string (rendered as-is, e.g. "TV-MA").
 */
export default function KPICard({ icon, label, value, suffix = "", accent = "red", delay = 0, isString = false }) {
  return (
    <GlassCard raised signal delay={delay} className="p-5 relative overflow-hidden group hover:border-white/20 transition-colors">
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-30"
        style={{ background: ACCENTS[accent] }}
      />
      <div className="flex items-start justify-between mb-3 relative z-10">
        <span
          className="text-xs font-mono uppercase tracking-wider"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {label}
        </span>
        {icon && (
          <span className="text-lg" style={{ color: ACCENTS[accent] }}>
            {icon}
          </span>
        )}
      </div>
      <div
        className="text-3xl font-display relative z-10"
        style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}
      >
        {isString ? value : <AnimatedCounter value={value} suffix={suffix} />}
      </div>
    </GlassCard>
  );
}
