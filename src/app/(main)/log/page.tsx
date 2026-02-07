import { getFoodItems } from "@/lib/queries/food-items";
import { getLogsForDate, getRecentFoods, isDayLogged } from "@/lib/queries/food-logs";
import { today } from "@/lib/utils/dates";
import { LogPageClient } from "@/components/log/log-page-client";

export default async function LogPage() {
  const currentDate = today();
  const [foodItems, logs, recentFoods, dayLogged] = await Promise.all([
    getFoodItems(),
    getLogsForDate(currentDate),
    getRecentFoods(),
    isDayLogged(currentDate),
  ]);

  return (
    <div className="mx-auto max-w-md px-4 lg:max-w-none">
      <LogPageClient
        initialDate={currentDate}
        foodItems={foodItems}
        initialLogs={logs}
        recentFoods={recentFoods}
        initialDayLogged={dayLogged}
      />
    </div>
  );
}
