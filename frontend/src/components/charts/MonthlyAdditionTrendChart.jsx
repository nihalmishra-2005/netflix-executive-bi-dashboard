import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 15: Monthly Content Addition Trend
export default function MonthlyAdditionTrendChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.monthlyAdditionTrend(filters), [JSON.stringify(filters)]);
  // Last 36 months for readability
  const recent = data?.slice(-36);

  return (
    <ChartCard eyebrow="Operational Cadence" title="Monthly Content Addition Trend" loading={loading} error={error} isEmpty={!recent?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={recent || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="month" {...AXIS_STYLE} interval={2} angle={-30} textAnchor="end" height={50} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} />
          <Line type="monotone" dataKey="count" stroke="#f5c518" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
