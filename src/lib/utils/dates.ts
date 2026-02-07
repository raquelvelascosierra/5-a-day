import { format, subDays, addDays, startOfWeek, differenceInDays } from "date-fns";

export function toDateString(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function today(): string {
  return toDateString(new Date());
}

export function getPreviousDay(dateStr: string): string {
  return toDateString(subDays(new Date(dateStr + "T00:00:00"), 1));
}

export function getNextDay(dateStr: string): string {
  return toDateString(addDays(new Date(dateStr + "T00:00:00"), 1));
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  const todayStr = today();
  if (dateStr === todayStr) return "Today";

  const yesterdayStr = getPreviousDay(todayStr);
  if (dateStr === yesterdayStr) return "Yesterday";

  return format(date, "EEE, d MMM yyyy");
}

export function isFutureDate(dateStr: string): boolean {
  return dateStr > today();
}

export function getDateRangeStart(range: string): string {
  const now = new Date();
  switch (range) {
    case "1w":
      return toDateString(subDays(now, 7));
    case "2w":
      return toDateString(subDays(now, 14));
    case "4w":
      return toDateString(subDays(now, 28));
    case "3m":
      return toDateString(subDays(now, 90));
    case "6m":
      return toDateString(subDays(now, 180));
    case "1y":
      return toDateString(subDays(now, 365));
    default:
      return toDateString(subDays(now, 28));
  }
}

export function getWeekdayName(dayIndex: number): string {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[dayIndex];
}

export function getYearStart(): string {
  const now = new Date();
  return toDateString(subDays(now, 365));
}

export { format, subDays, addDays, startOfWeek, differenceInDays };
