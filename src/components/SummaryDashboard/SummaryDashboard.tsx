import { useSummary } from "@/hooks/useSummary";
import { KPICards } from "./KPICards";
import { QuarterlySummaryTable } from "./QuarterlySummaryTable";
import { Loader2 } from "lucide-react";

interface SummaryDashboardProps {
  selectedYears: number[];
}

export function SummaryDashboard({ selectedYears }: SummaryDashboardProps) {
  const { summary, loading, error } = useSummary();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading summary data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-destructive mb-2">Failed to load summary data</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground">No summary data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <KPICards
        totalNB={summary.totalNB}
        totalRevenue={summary.totalRevenue}
        totalNbRevenue={summary.totalNbRevenue}
      />

      <div>
        <h3 className="text-xl font-bold mb-4">Quarterly Revenue Forecast</h3>
        <QuarterlySummaryTable summaryData={summary} selectedYears={selectedYears} />
      </div>
    </div>
  );
}
