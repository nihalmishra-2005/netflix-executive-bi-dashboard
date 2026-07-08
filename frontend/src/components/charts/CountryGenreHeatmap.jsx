import { useState, Fragment } from "react";
import { motion } from "framer-motion";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";

// Chart 9: Country vs Genre Heatmap — custom CSS grid (Recharts has no native heatmap)
export default function CountryGenreHeatmap({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.countryGenreHeatmap(filters, 7), [JSON.stringify(filters)]);
  const [tooltip, setTooltip] = useState(null);

  const countries = data?.countries || [];
  const genres = data?.genres || [];
  const matrix = data?.matrix || [];
  const max = matrix.length ? Math.max(...matrix.map((m) => m.count)) : 0;

  const getCount = (country, genre) => matrix.find((m) => m.country === country && m.genre === genre)?.count || 0;

  const colorFor = (count) => {
    if (!max) return "rgba(255,255,255,0.03)";
    const intensity = count / max;
    // interpolate from panel color to brand red
    return `rgba(229, 9, 20, ${0.08 + intensity * 0.75})`;
  };

  return (
    <ChartCard
      eyebrow="Cross-Market Strategy"
      title="Country vs Genre Heatmap"
      description="Top 7 countries × top 7 genres, by title count"
      loading={loading}
      error={error}
      isEmpty={!countries.length}
      height={360}
    >
      <div className="overflow-x-auto h-full">
        <div className="relative" style={{ minWidth: 560 }}>
          <div className="grid" style={{ gridTemplateColumns: `110px repeat(${genres.length}, 1fr)` }}>
            <div />
            {genres.map((g) => (
              <div key={g} className="text-[10px] px-1 pb-2 text-center truncate rotate-0" style={{ color: "var(--color-text-tertiary)" }} title={g}>
                {g.length > 12 ? g.slice(0, 11) + "…" : g}
              </div>
            ))}
            {countries.map((country) => (
              <Fragment key={country}>
                <div className="text-xs pr-2 flex items-center truncate" style={{ color: "var(--color-text-secondary)" }}>
                  {country}
                </div>
                {genres.map((genre) => {
                  const count = getCount(country, genre);
                  return (
                    <motion.div
                      key={country + genre}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onMouseEnter={() => setTooltip({ country, genre, count })}
                      onMouseLeave={() => setTooltip(null)}
                      className="aspect-square m-0.5 rounded-md flex items-center justify-center text-[10px] font-mono cursor-default"
                      style={{ background: colorFor(count), color: count / max > 0.5 ? "#fff" : "var(--color-text-tertiary)" }}
                    >
                      {count > 0 ? count : ""}
                    </motion.div>
                  );
                })}
              </Fragment>
            ))}
          </div>
          {tooltip && (
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full px-3 py-1.5 rounded-lg text-xs font-mono glass-panel-raised whitespace-nowrap z-10"
              style={{ color: "var(--color-text-primary)" }}
            >
              {tooltip.country} · {tooltip.genre}: <strong>{tooltip.count}</strong>
            </div>
          )}
        </div>
      </div>
    </ChartCard>
  );
}
