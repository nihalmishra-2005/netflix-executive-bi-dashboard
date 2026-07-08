import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 4: Year-wise Content Growth — Line
export default function YearlyGrowthChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.yearlyGrowth(filters), [JSON.stringify(filters)]);
  // Focus on the meaningful streaming-era range for readability
  const filtered = data?.filter((d) => d.year >= 2000);

  return (
    <ChartCard eyebrow="Growth Trajectory" title="Year-wise Content Growth" loading={loading} error={error} isEmpty={!filtered?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={filtered || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="year" {...AXIS_STYLE} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} />
          <Line type="monotone" dataKey="count" stroke="#e50914" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#e50914" }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
