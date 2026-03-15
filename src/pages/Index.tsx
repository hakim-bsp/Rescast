import { useState, useMemo, useEffect } from "react";
import { TabNavigation } from "@/components/Layout/TabNavigation";
import { YearSelector } from "@/components/Layout/YearSelector";
import { ProjectsTable } from "@/components/ProjectsTable/ProjectsTable";
import { SummaryDashboard } from "@/components/SummaryDashboard/SummaryDashboard";
import { Button } from "@/components/ui/button";
import { FilterPanel } from "@/components/Filters/FilterPanel";
import { useProjectsData } from "@/hooks/useProjectsData";
import { useRequirements } from "@/hooks/useRequirements";
import { exportToExcel, exportSummaryToExcel } from "@/utils/exportToExcel";
import { useSummary } from "@/hooks/useSummary";
import toast, { Toaster } from "react-hot-toast";
import { Download } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

const Index = () => {
  const [activeTab, setActiveTab] = useState<"projects" | "summary">("projects");
  const { projects, filters, setFilters, clearFilters, loading } = useProjectsData();
  const { years, loading: requirementsLoading } = useRequirements();
  const { summary } = useSummary();

  // Extract available years from API data
  const availableYears = useMemo(() =>
    years.map(y => y.label).sort((a, b) => a - b),
    [years]
  );

  const [selectedYears, setSelectedYears] = useState<number[]>([]);

  // Set default selected years when available years are loaded
  useEffect(() => {
    if (availableYears.length > 0 && selectedYears.length === 0) {
      // Default to current year and next 2 years
      const defaultYears = availableYears.filter(y => y >= CURRENT_YEAR && y <= CURRENT_YEAR + 2);
      if (defaultYears.length > 0) {
        setSelectedYears(defaultYears);
      }
    }
  }, [availableYears, selectedYears]);

  const handleExport = () => {
    try {
      exportToExcel(projects);
      toast.success("Data exported successfully!");
    } catch (error) {
      toast.error("Failed to export data");
      console.error(error);
    }
  };

  const handleSummaryExport = () => {
    try {
      if (!summary) {
        toast.error("Summary data not loaded yet");
        return;
      }
      exportSummaryToExcel(summary, selectedYears);
      toast.success("Summary exported successfully!");
    } catch (error) {
      toast.error("Failed to export summary");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="p-6">
        {activeTab === "projects" ? (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1" />
              <div className="flex items-center gap-3">
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  onClearFilters={clearFilters}
                />
                <Button onClick={handleExport} variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export to Excel
                </Button>
              </div>
            </div>

            <YearSelector
              availableYears={availableYears}
              selectedYears={selectedYears}
              onYearsChange={setSelectedYears}
            />

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading projects...</p>
                </div>
              </div>
            ) : (
              <>
                <ProjectsTable projects={projects} selectedYears={selectedYears} />
                <div className="text-sm text-muted-foreground text-center">
                  Showing {projects.length} projects
                </div>
              </>
            )}
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading summary data...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <YearSelector
                availableYears={availableYears}
                selectedYears={selectedYears}
                onYearsChange={setSelectedYears}
              />
              <Button onClick={handleSummaryExport} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export to Excel
              </Button>
            </div>
            <SummaryDashboard selectedYears={selectedYears} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
