import { YearlyQuarterlyData } from "@/types";
import { cn } from "@/lib/utils";

interface RevenueSummaryTableProps {
  potentielRevenue: YearlyQuarterlyData;
  selectedYears: number[];
}

export function RevenueSummaryTable({ potentielRevenue, selectedYears }: RevenueSummaryTableProps) {

  // Calculate year total
  const calculateYearTotal = (year: string): number => {
    const yearData = potentielRevenue[year];
    if (!yearData) return 0;
    return yearData.Q1 + yearData.Q2 + yearData.Q3 + yearData.Q4;
  };

  // Get heatmap color based on value
  const getHeatmapColor = (value: number) => {
    if (value === 0) return "";
    if (value < 20) return "bg-blue-50 text-blue-900";
    if (value < 50) return "bg-green-50 text-green-900";
    if (value < 80) return "bg-yellow-50 text-yellow-900";
    return "bg-orange-50 text-orange-900";
  };

  return (
    <div className="overflow-x-auto border rounded-lg shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gradient-to-r from-primary/10 to-primary/5">
            <th className="px-4 py-3 text-left font-semibold border-r sticky left-0 bg-primary/10 z-10">
              Year
            </th>
            <th className="px-3 py-3 text-center font-medium border-r">Q1</th>
            <th className="px-3 py-3 text-center font-medium border-r">Q2</th>
            <th className="px-3 py-3 text-center font-medium border-r">Q3</th>
            <th className="px-3 py-3 text-center font-medium border-r">Q4</th>
            <th className="px-4 py-3 text-center font-semibold bg-primary/20">
              Year Total
            </th>
          </tr>
        </thead>
        <tbody>
          {selectedYears.map((year, idx) => {
            const yearStr = year.toString();
            const yearData = potentielRevenue[yearStr];
            const yearTotal = calculateYearTotal(yearStr);

            if (!yearData) return null;

            return (
              <tr
                key={year}
                className={cn(
                  "hover:bg-accent/50 transition-colors",
                  idx % 2 === 0 ? "bg-background" : "bg-accent/20"
                )}
              >
                <td className={cn(
                  "px-4 py-3 font-semibold border-r sticky left-0 z-10",
                  idx % 2 === 0 ? "bg-background" : "bg-accent/20"
                )}>
                  {year}
                </td>
                <td className={cn(
                  "px-3 py-3 text-center border-r",
                  getHeatmapColor(yearData.Q1)
                )}>
                  {yearData.Q1 > 0 ? yearData.Q1.toFixed(2) : "—"}
                </td>
                <td className={cn(
                  "px-3 py-3 text-center border-r",
                  getHeatmapColor(yearData.Q2)
                )}>
                  {yearData.Q2 > 0 ? yearData.Q2.toFixed(2) : "—"}
                </td>
                <td className={cn(
                  "px-3 py-3 text-center border-r",
                  getHeatmapColor(yearData.Q3)
                )}>
                  {yearData.Q3 > 0 ? yearData.Q3.toFixed(2) : "—"}
                </td>
                <td className={cn(
                  "px-3 py-3 text-center border-r",
                  getHeatmapColor(yearData.Q4)
                )}>
                  {yearData.Q4 > 0 ? yearData.Q4.toFixed(2) : "—"}
                </td>
                <td className="px-4 py-3 text-center font-bold bg-primary/10 text-primary">
                  {yearTotal.toFixed(2)}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="bg-gradient-to-r from-primary/20 to-primary/10 font-bold border-t-2">
            <td className="px-4 py-3 text-left sticky left-0 bg-primary/20 z-10">
              Grand Total
            </td>
            <td className="px-3 py-3 text-center border-r">
              {selectedYears.reduce((sum, year) => {
                const yearData = potentielRevenue[year.toString()];
                return sum + (yearData?.Q1 || 0);
              }, 0).toFixed(2)}
            </td>
            <td className="px-3 py-3 text-center border-r">
              {selectedYears.reduce((sum, year) => {
                const yearData = potentielRevenue[year.toString()];
                return sum + (yearData?.Q2 || 0);
              }, 0).toFixed(2)}
            </td>
            <td className="px-3 py-3 text-center border-r">
              {selectedYears.reduce((sum, year) => {
                const yearData = potentielRevenue[year.toString()];
                return sum + (yearData?.Q3 || 0);
              }, 0).toFixed(2)}
            </td>
            <td className="px-3 py-3 text-center border-r">
              {selectedYears.reduce((sum, year) => {
                const yearData = potentielRevenue[year.toString()];
                return sum + (yearData?.Q4 || 0);
              }, 0).toFixed(2)}
            </td>
            <td className="px-4 py-3 text-center bg-primary/30 text-primary">
              {selectedYears.reduce((sum, year) => {
                return sum + calculateYearTotal(year.toString());
              }, 0).toFixed(2)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
