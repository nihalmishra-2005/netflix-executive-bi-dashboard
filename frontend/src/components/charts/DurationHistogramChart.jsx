import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 6: Duration Analysis — Histogram (movies only)
export default function DurationHistogramChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.durationHistogram(filters), [JSON.stringify(filters)]);

  return (
    <ChartCard eyebrow="Runtime Patterns" title="Duration Analysis" description="Movie runtime in minutes" loading={loading} error={error} isEmpty={!data?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="label" {...AXIS_STYLE} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="count" fill="#f5c518" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
