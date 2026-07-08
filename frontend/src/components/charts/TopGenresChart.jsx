import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { CHART_COLORS, TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 2: Top 10 Genres — Horizontal Bar
export default function TopGenresChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.topGenres(filters, 10), [JSON.stringify(filters)]);

  return (
    <ChartCard eyebrow="Catalog Composition" title="Top 10 Genres" loading={loading} error={error} isEmpty={!data?.length} height={340}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data || []} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid horizontal={false} {...GRID_STYLE} />
          <XAxis type="number" {...AXIS_STYLE} />
          <YAxis type="category" dataKey="genre" width={150} {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="count" radius={[0, 6, 6, 0]}>
            {(data || []).map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
