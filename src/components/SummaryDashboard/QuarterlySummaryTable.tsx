import React from "react";
import { ApiSummary } from "@/types";
import { cn } from "@/lib/utils";

interface QuarterlySummaryTableProps {
  summaryData: ApiSummary;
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

  // Helper to get value from API structure
  const getValue = (yearlyData: any, year: number, quarter: number): number => {
    const yearStr = year.toString();
    const quarterKey = `Q${quarter}` as 'Q1' | 'Q2' | 'Q3' | 'Q4';
    return yearlyData?.[yearStr]?.[quarterKey] || 0;
  };

  const rows = [
    { label: "Potentiel A", data: summaryData.PotentielA, isCategory: true },
    { label: "Potentiel B", data: summaryData.PotentielB, isCategory: true },
    { label: "Potentiel C", data: summaryData.PotentielC, isCategory: true },
    { label: "Revenus potentiels", data: summaryData.PotentielRevenue, isBold: true },
    { label: "Revenus planifiés", data: summaryData.PlannedRevenue, isBold: false },
    { label: "Objectifs corporatifs", data: summaryData.CorporateObjectives, isObjective: true },
    { label: "Sommaire (ratio)", data: null, isSummary: true }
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
                row.isBold && "font-semibold border-t-2 border-b-2",
                row.isSummary && "border-t border-primary/20"
              )}
            >
              <td className={cn(
                "px-4 py-3 border-r sticky left-0 z-10",
                rowIdx % 2 === 0 ? "bg-background" : "bg-surface",
                row.isBold && "font-bold",
                row.isSummary && "bg-primary/5 font-semibold text-primary"
              )}>
                {row.label}
              </td>
              {selectedYears.map(year => {
                // Special handling for Sommaire row
                if (row.isSummary) {
                  // Calculate total of Revenus potentiels for this year
                  const revenuTotal =
                    getValue(summaryData.PotentielRevenue, year, 1) +
                    getValue(summaryData.PotentielRevenue, year, 2) +
                    getValue(summaryData.PotentielRevenue, year, 3) +
                    getValue(summaryData.PotentielRevenue, year, 4);

                  return (
                    <React.Fragment key={year}>
                      <td
                        colSpan={4}
                        className="px-3 py-3 text-center border-r bg-gradient-to-r from-primary/10 to-primary/5"
                      >
                        <div className="inline-flex items-baseline gap-2">
                          <span className="text-base font-bold text-primary">
                            {revenuTotal.toFixed(2)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            M
                          </span>
                        </div>
                      </td>
                    </React.Fragment>
                  );
                }

                // Regular rows
                return (
                  <React.Fragment key={year}>
                    {[1, 2, 3, 4].map(q => {
                      let numValue = 0;

                      if (row.data) {
                        numValue = getValue(row.data, year, q);
                      }

                      return (
                        <td
                          key={`${year}-Q${q}`}
                          className={cn(
                            "px-2 py-3 text-center border-r",
                            !row.isObjective && getHeatmapColor(numValue)
                          )}
                        >
                          {row.isObjective
                            ? numValue.toFixed(0)
                            : numValue > 0
                            ? numValue.toFixed(2)
                            : ""}
                        </td>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
