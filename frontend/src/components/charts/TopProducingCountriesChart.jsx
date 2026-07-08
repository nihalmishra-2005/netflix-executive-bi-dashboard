import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { CHART_COLORS, TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 10: Top Producing Countries — vertical bar
export default function TopProducingCountriesChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.topCountries(filters, 8), [JSON.stringify(filters)]);

  return (
    <ChartCard eyebrow="Market Concentration" title="Top Producing Countries" loading={loading} error={error} isEmpty={!data?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="country" {...AXIS_STYLE} interval={0} angle={-30} textAnchor="end" height={60} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {(data || []).map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
