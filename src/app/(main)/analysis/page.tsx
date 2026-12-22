import { getLogsForPastYear, getLoggedDaysForPastYear } from "@/lib/queries/analysis";
import { AnalysisPageClient } from "@/components/analysis/analysis-page-client";

export default async function AnalysisPage() {
  const [allLogs, loggedDays] = await Promise.all([
    getLogsForPastYear(),
    getLoggedDaysForPastYear(),
  ]);

  return (
    <AnalysisPageClient
      allLogs={allLogs}
      loggedDays={Array.from(loggedDays)}
    />
  );
}
