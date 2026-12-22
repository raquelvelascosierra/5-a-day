// Heatmap: sand for 0, then light to dark green up to 7+. Pale grey for unlogged.
const HEATMAP_SCALE = [
  "#e6cba6", // 0
  "#c6dbcc", // 1
  "#adcab5", // 2
  "#94b89f", // 3
  "#76a286", // 4
  "#5a8a6e", // 5
  "#427058", // 6
  "#2c5442", // 7+
];

export const HEATMAP_UNLOGGED = "#e4e7e4"; // pale grey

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
      return "#e3a05c";
    case "vegetable":
      return "#5f8a70";
    case "legume":
      return "#7a5c48";
    default:
      return "#7a8a81";
  }
}
