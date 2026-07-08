// Shared across all Recharts components so the dashboard reads as one system.
export const CHART_COLORS = [
  "#e50914", // brand red
  "#f5c518", // amber
  "#2dd4bf", // teal
  "#8b7cf6", // violet
  "#fb7185", // rose
  "#60a5fa", // blue
  "#34d399", // green
  "#fb923c", // orange
  "#c084fc", // purple
  "#facc15", // yellow
];

export const TOOLTIP_STYLE = {
  contentStyle: {
    background: "#1c1c20",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: "10px",
    fontSize: "12px",
    fontFamily: "IBM Plex Mono, monospace",
  },
  labelStyle: { color: "#f0f0f0", marginBottom: 4 },
  itemStyle: { color: "#9a9aa1" },
};

export const AXIS_STYLE = {
  stroke: "#5f5f66",
  fontSize: 11,
  fontFamily: "IBM Plex Mono, monospace",
};

export const GRID_STYLE = { stroke: "rgba(255,255,255,0.06)" };
