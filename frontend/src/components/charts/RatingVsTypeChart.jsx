import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { TOOLTIP_STYLE, AXIS_STYLE, GRID_STYLE } from "./chartTheme";

// Chart 12: Rating vs Content Type — grouped bar
export default function RatingVsTypeChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.ratingVsType(filters), [JSON.stringify(filters)]);
  const top8 = data?.slice(0, 8);

  return (
    <ChartCard eyebrow="Content Classification" title="Rating vs Content Type" loading={loading} error={error} isEmpty={!top8?.length}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={top8 || []} margin={{ left: -10, right: 10 }}>
          <CartesianGrid {...GRID_STYLE} vertical={false} />
          <XAxis dataKey="rating" {...AXIS_STYLE} />
          <YAxis {...AXIS_STYLE} />
          <Tooltip {...TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter, sans-serif", color: "#9a9aa1" }} />
          <Bar dataKey="Movie" fill="#e50914" radius={[4, 4, 0, 0]} />
          <Bar dataKey="TV Show" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
