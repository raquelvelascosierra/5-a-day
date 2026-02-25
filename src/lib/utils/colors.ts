// Heatmap: red (0) -> dark purple (7+). Grey for unlogged.
const HEATMAP_SCALE = [
  "#ef4444", // 0 - red
  "#f97316", // 1 - orange
  "#eab308", // 2 - yellow
  "#84cc16", // 3 - lime
  "#22c55e", // 4 - green
  "#0ea5e9", // 5 - sky blue
  "#6366f1", // 6 - indigo
  "#7c3aed", // 7+ - dark purple
];

export const HEATMAP_UNLOGGED = "#e5e7eb"; // grey

export function getHeatmapColor(count: number): string {
  const idx = Math.min(Math.floor(count), HEATMAP_SCALE.length - 1);
  return HEATMAP_SCALE[idx];
}

export function getHeatmapScale() {
  return HEATMAP_SCALE;
}

export function getCategoryColor(category: string): string {
  switch (category) {
    case "fruit":
      return "#f97316";
    case "vegetable":
      return "#22c55e";
    case "legume":
      return "#92400e";
    default:
      return "#6b7280";
  }
}
