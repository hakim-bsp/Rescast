import { useMemo } from "react";
import { Project } from "@/types/project";
import { calculateSummaryData } from "@/utils/calculations";
// import { KPICards } from "./KPICards";
import { QuarterlySummaryTable } from "./QuarterlySummaryTable";

interface SummaryDashboardProps {
  projects: Project[];
  selectedYears: number[];
}

export function SummaryDashboard({ projects, selectedYears }: SummaryDashboardProps) {
  const summaryData = useMemo(() => calculateSummaryData(projects), [projects]);

  return (
    <div className="space-y-8">
{/*       <KPICards
        totalPotential={summaryData.totalPotential}
        activeProjects={summaryData.activeProjects}
        currentQuarterRevenue={summaryData.currentQuarterRevenue}
        corporateTarget={summaryData.corporateTarget}
      /> */}

      <div>
        <h3 className="text-xl font-bold mb-4">Quarterly Revenue Forecast</h3>
        <QuarterlySummaryTable summaryData={summaryData} selectedYears={selectedYears} />
      </div>
    </div>
  );
}
