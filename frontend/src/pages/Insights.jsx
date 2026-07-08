import { motion } from "framer-motion";
import { FiGlobe, FiFilm, FiTrendingUp, FiAward, FiBarChart2, FiUsers, FiTarget } from "react-icons/fi";
import { useFilters } from "../context/FilterContext";
import useApiData from "../hooks/useApiData";
import { endpoints } from "../api/client";
import GlassCard from "../components/ui/GlassCard";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import FilterPanel from "../components/filters/FilterPanel";

const CATEGORY_ICONS = {
  "Content Origin": FiGlobe,
  "Genre Strategy": FiFilm,
  "Content Mix": FiTrendingUp,
  "Audience & Compliance": FiAward,
  "Growth Trend": FiBarChart2,
  "Talent & Production": FiUsers,
  "Strategic Recommendation": FiTarget,
};

const CATEGORY_ACCENTS = {
  "Content Origin": "var(--color-signal-teal)",
  "Genre Strategy": "var(--color-signal-amber)",
  "Content Mix": "var(--color-brand-red)",
  "Audience & Compliance": "var(--color-signal-violet)",
  "Growth Trend": "var(--color-signal-teal)",
  "Talent & Production": "var(--color-signal-amber)",
  "Strategic Recommendation": "var(--color-brand-red)",
};

export default function Insights() {
  const { filters } = useFilters();
  const { data: insights, loading, error } = useApiData(() => endpoints.insights(filters), [JSON.stringify(filters)]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] mb-1.5" style={{ color: "var(--color-signal-amber)" }}>
          Auto-Generated
        </p>
        <h1 className="text-3xl md:text-4xl font-display tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
          Business Insights
        </h1>
        <p className="text-sm mt-2 max-w-2xl" style={{ color: "var(--color-text-secondary)" }}>
          Insights below are computed live from the currently filtered catalog — narrow by country, genre, or year to see how the read changes.
        </p>
      </div>

      <FilterPanel />

      {error && (
        <GlassCard className="p-6 text-sm" style={{ color: "var(--color-signal-rose)" }}>
          Couldn't generate insights: {error}
        </GlassCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {loading || !insights
          ? Array.from({ length: 6 }).map((_, i) => <LoadingSkeleton key={i} variant="chart" className="h-40" />)
          : insights.map((insight, i) => {
              const Icon = CATEGORY_ICONS[insight.category] || FiTarget;
              const accent = CATEGORY_ACCENTS[insight.category] || "var(--color-brand-red)";
              return (
                <motion.div
                  key={insight.category}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <GlassCard raised className="p-5 h-full">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${accent}22` }}>
                        <Icon style={{ color: accent }} size={16} />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-wider" style={{ color: "var(--color-text-tertiary)" }}>
                          {insight.category}
                        </p>
                        <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                          {insight.question}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                      {insight.insight}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
      </div>
    </div>
  );
}
