import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 11: Average Duration by Genre — Movies only
export default function AvgDurationByGenreChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.avgDurationByGenre(filters), [JSON.stringify(filters)]);

  return (
    <ChartCard eyebrow="Format Depth" title="Average Duration by Genre" description="Minutes, movies only" loading={loading} error={error} isEmpty={!data?.length} height={340}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data || []} layout="vertical" margin={{ left: 10, right: 30 }}>
          <CartesianGrid horizontal={false} {...GRID_STYLE} />
          <XAxis type="number" {...AXIS_STYLE} />
          <YAxis type="category" dataKey="genre" width={150} {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="avgDuration" fill="#8b7cf6" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
