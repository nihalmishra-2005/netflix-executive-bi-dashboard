import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { CHART_COLORS, TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 7: Director-wise Analysis — Top 10 Directors
export default function TopDirectorsChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.topDirectors(filters, 10), [JSON.stringify(filters)]);

  return (
    <ChartCard eyebrow="Talent & Production" title="Top 10 Directors" loading={loading} error={error} isEmpty={!data?.length} height={340}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data || []} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid horizontal={false} {...GRID_STYLE} />
          <XAxis type="number" {...AXIS_STYLE} />
          <YAxis type="category" dataKey="director" width={130} {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="count" radius={[0, 6, 6, 0]}>
            {(data || []).map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[(i + 3) % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
