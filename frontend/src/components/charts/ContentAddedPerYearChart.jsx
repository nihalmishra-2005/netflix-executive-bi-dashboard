import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Charts 13 & 14: Movies Added Per Year / TV Shows Added Per Year — toggle
export default function ContentAddedPerYearChart({ filters }) {
  const [type, setType] = useState("Movie");
  const { data, loading, error } = useApiData(
    () => endpoints.contentAddedPerYear(filters, type),
    [JSON.stringify(filters), type]
  );

  return (
    <ChartCard
      eyebrow="Acquisition Pace"
      title={`${type === "Movie" ? "Movies" : "TV Shows"} Added Per Year`}
      description="Based on Netflix catalog 'date added', not release year"
      loading={loading}
      error={error}
      isEmpty={!data?.length}
      action={
        <div className="flex gap-1 glass-panel rounded-lg p-1">
          {["Movie", "TV Show"].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className="text-xs px-2.5 py-1 rounded-md transition-colors font-medium"
              style={{
                background: type === t ? "var(--color-brand-red)" : "transparent",
                color: type === t ? "#fff" : "var(--color-text-secondary)",
              }}
            >
              {t === "Movie" ? "Movies" : "TV Shows"}
            </button>
          ))}
        </div>
      }
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="year" {...AXIS_STYLE} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="count" fill={type === "Movie" ? "#e50914" : "#2dd4bf"} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
