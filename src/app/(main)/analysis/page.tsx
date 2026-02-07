import { getLogsForYear, getLoggedDaysForYear } from "@/lib/queries/analysis";
import { AnalysisPageClient } from "@/components/analysis/analysis-page-client";

export default async function AnalysisPage() {
  const [allLogs, loggedDays] = await Promise.all([
    getLogsForYear(),
    getLoggedDaysForYear(),
  ]);

  return (
    <AnalysisPageClient
      allLogs={allLogs}
      loggedDays={Array.from(loggedDays)}
    />
  );
}
