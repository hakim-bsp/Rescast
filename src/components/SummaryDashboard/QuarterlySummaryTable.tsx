import { SummaryData } from "@/utils/calculations";
import { cn } from "@/lib/utils";

interface QuarterlySummaryTableProps {
  summaryData: SummaryData;
  selectedYears: number[];
}

export function QuarterlySummaryTable({ summaryData, selectedYears }: QuarterlySummaryTableProps) {

  const getHeatmapColor = (value: number) => {
    if (value === 0) return "";
    if (value < 10) return "bg-yellow-100 text-yellow-900";
    if (value < 30) return "bg-green-100 text-green-900";
    if (value < 50) return "bg-green-200 text-green-900";
    return "bg-green-300 text-green-900";
  };

  const rows = [
    { label: "Potentiel A", data: summaryData.categoryA, isCategory: true },
    { label: "Potentiel B", data: summaryData.categoryB, isCategory: true },
    { label: "Potentiel C", data: summaryData.categoryC, isCategory: true },
    { label: "Revenus potentiels", data: summaryData.totalRevenues, isBold: true },
    { label: "Revenus planifiés", data: summaryData.plannedRevenues, isBold: false },
    { label: "Objectifs corporatifs", data: summaryData.corporateObjectives, isObjective: true },
    { label: "Sommaire (ratio)", data: summaryData.summary, isSummary: true }
  ];

  return (
    <div className="overflow-x-auto border rounded-lg">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-accent">
            <th className="px-4 py-3 text-left font-semibold border-r sticky left-0 bg-accent z-10">
              Metric
            </th>
            {selectedYears.map(year => (
              <th
                key={year}
                colSpan={4}
                className="px-4 py-3 text-center font-bold border-r border-l"
              >
                {year}
              </th>
            ))}
          </tr>
          <tr className="bg-accent/50">
            <th className="px-4 py-2 text-left text-xs border-r sticky left-0 bg-accent/50 z-10" />
            {selectedYears.map(year => (
              <>
                {[1, 2, 3, 4].map(q => (
                  <th
                    key={`${year}-Q${q}`}
                    className="px-2 py-2 text-center text-xs font-medium border-r"
                  >
                    Q{q}
                  </th>
                ))}
              </>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={row.label}
              className={cn(
                "hover:bg-surface-hover transition-colors",
                rowIdx % 2 === 0 ? "bg-background" : "bg-surface",
                row.isBold && "font-semibold border-t-2 border-b-2"
              )}
            >
              <td className={cn(
                "px-4 py-3 border-r sticky left-0 z-10",
                rowIdx % 2 === 0 ? "bg-background" : "bg-surface",
                row.isBold && "font-bold"
              )}>
                {row.label}
              </td>
              {selectedYears.map(year => (
                <>
                  {[1, 2, 3, 4].map(q => {
                    const key = `${year}-Q${q}` as keyof typeof row.data;
                    const value = row.data[key];
                    const numValue = typeof value === "number" ? value : 0;
                    
                    return (
                      <td
                        key={key}
                        className={cn(
                          "px-2 py-3 text-center border-r",
                          !row.isSummary && !row.isObjective && getHeatmapColor(numValue)
                        )}
                      >
                        {row.isSummary
                          ? numValue.toFixed(2)
                          : row.isObjective
                          ? numValue.toFixed(0)
                          : numValue > 0
                          ? numValue.toFixed(2)
                          : ""}
                      </td>
                    );
                  })}
                </>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
