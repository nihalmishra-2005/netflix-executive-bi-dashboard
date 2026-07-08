import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import ChartCard from "./ChartCard";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { CHART_COLORS, TOOLTIP_STYLE } from "./chartTheme";

// Chart 1: Movies vs TV Shows — Donut
export default function TypeDistributionChart({ filters }) {
  const { data, loading, error } = useApiData(() => endpoints.typeDistribution(filters), [JSON.stringify(filters)]);

  return (
    <ChartCard
      eyebrow="Content Mix"
      title="Movies vs TV Shows"
      loading={loading}
      error={error}
      isEmpty={!data?.length}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data || []}
            dataKey="value"
            nameKey="name"
            innerRadius="60%"
            outerRadius="85%"
            paddingAngle={3}
          >
            {(data || []).map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip {...TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter, sans-serif", color: "#9a9aa1" }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
