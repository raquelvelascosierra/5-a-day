export const DAILY_TARGET = 5;

export const CATEGORY_LABELS: Record<string, string> = {
  fruit: "Fruit",
  vegetable: "Vegetables",
  legume: "Legumes",
};

export const COLOR_MAP: Record<string, string> = {
  red: "#ef4444",
  orange: "#f97316",
  yellow: "#eab308",
  green: "#22c55e",
  blue: "#3b82f6",
  purple: "#a855f7",
  white: "#f5f5f4",
  beige: "#d4a574",
  brown: "#92400e",
};

export const PROGRESS_MESSAGES = [
  { max: 0, message: "Let's get started!" },
  { max: 1, message: "Great start! Keep going!" },
  { max: 2, message: "Nice! 3 more to go!" },
  { max: 3, message: "Halfway there!" },
  { max: 4, message: "Almost there! Just 1 more!" },
  { max: 5, message: "You hit your 5-a-day!" },
];

export function getProgressMessage(portions: number): string {
  if (portions >= 5) return "You hit your 5-a-day! 🎉";
  const remaining = 5 - portions;
  if (portions === 0) return "Let's get started!";
  if (portions === 1) return `Great start! ${remaining} more to go!`;
  if (portions === 2) return `Nice! ${remaining} more to go!`;
  if (portions === 3) return "Halfway there!";
  if (portions === 4) return "Almost there! Just 1 more!";
  return "";
}
