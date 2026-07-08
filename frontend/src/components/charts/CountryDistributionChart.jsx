import { useState } from "react";
import { motion } from "framer-motion";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { CHART_COLORS } from "./chartTheme";

/**
 * Chart 3: Content by Country
 * -----------------------------
 * Rendered as an interactive ranked proportional bar list rather than a
 * literal geographic choropleth. For an executive audience, a ranked list
 * with exact counts and click-to-filter is more decision-useful than a
 * map (most countries would render as unreadable slivers on a world map
 * given how concentrated the catalog is in ~10 countries). Clicking a row
 * applies that country as the active global filter.
 */
export default function CountryDistributionChart({ filters, onSelectCountry }) {
  const { data, loading, error } = useApiData(() => endpoints.topCountries(filters, 12), [JSON.stringify(filters)]);
  const [hovered, setHovered] = useState(null);

  const max = data?.length ? Math.max(...data.map((d) => d.count)) : 0;

  return (
    <ChartCard
      eyebrow="Global Footprint"
      title="Content by Country"
      description="Click a country to filter the whole dashboard"
      loading={loading}
      error={error}
      isEmpty={!data?.length}
      height={340}
    >
      <div className="space-y-2.5 overflow-y-auto pr-1" style={{ height: "100%" }}>
        {(data || []).map((row, i) => (
          <motion.button
            key={row.country}
            onClick={() => onSelectCountry?.(row.country)}
            onMouseEnter={() => setHovered(row.country)}
            onMouseLeave={() => setHovered(null)}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="w-full text-left group"
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-xs font-medium truncate"
                style={{ color: hovered === row.country ? "#f0f0f0" : "#9a9aa1" }}
              >
                {row.country}
              </span>
              <span className="text-xs font-mono" style={{ color: "var(--color-text-tertiary)" }}>
                {row.count}
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(row.count / max) * 100}%` }}
                transition={{ duration: 0.6, delay: i * 0.03, ease: "easeOut" }}
                className="h-full rounded-full transition-opacity group-hover:opacity-100"
                style={{
                  background: CHART_COLORS[i % CHART_COLORS.length],
                  opacity: hovered && hovered !== row.country ? 0.4 : 1,
                }}
              />
            </div>
          </motion.button>
        ))}
      </div>
    </ChartCard>
  );
}
