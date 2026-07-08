import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 8: Release Trend — Movies vs TV Shows over time (stacked area)
export default function ReleaseTrendChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.releaseTrend(filters), [JSON.stringify(filters)]);
  const filtered = data?.filter((d) => d.year >= 2000);

  return (
    <ChartCard eyebrow="Format Evolution" title="Release Trend: Movies vs TV Shows" loading={loading} error={error} isEmpty={!filtered?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={filtered || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="year" {...AXIS_STYLE} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter, sans-serif", color: "#9a9aa1" }} />
          <Area type="monotone" dataKey="Movie" stackId="1" stroke="#e50914" fill="#e50914" fillOpacity={0.35} />
          <Area type="monotone" dataKey="TV Show" stackId="1" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.35} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
