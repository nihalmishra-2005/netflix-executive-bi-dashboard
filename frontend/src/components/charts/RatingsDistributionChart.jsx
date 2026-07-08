import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { CHART_COLORS, TOOLTIP_STYLE } from "./chartTheme";

// Chart 5: Ratings Distribution — Pie
export default function RatingsDistributionChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.ratingsDistribution(filters), [JSON.stringify(filters)]);
  const top8 = data?.slice(0, 8);

  return (
    <ChartCard eyebrow="Audience & Compliance" title="Ratings Distribution" loading={loading} error={error} isEmpty={!top8?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={top8 || []} dataKey="count" nameKey="rating" outerRadius="80%" label={({ rating, percent }) => `${rating} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
            {(top8 || []).map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip {...TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Inter, sans-serif", color: "#9a9aa1" }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
