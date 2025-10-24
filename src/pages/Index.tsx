import { useState } from "react";
import { TabNavigation } from "@/components/Layout/TabNavigation";
import { YearSelector } from "@/components/Layout/YearSelector";
import { ProjectsTable } from "@/components/ProjectsTable/ProjectsTable";
import { SummaryDashboard } from "@/components/SummaryDashboard/SummaryDashboard";
import { Button } from "@/components/ui/button";
import { FilterPanel } from "@/components/Filters/FilterPanel";
import { useProjectsData } from "@/hooks/useProjectsData";
import { exportToExcel } from "@/utils/exportToExcel";
import toast, { Toaster } from "react-hot-toast";
import { Download } from "lucide-react";

const AVAILABLE_YEARS = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032];
const CURRENT_YEAR = new Date().getFullYear();

const Index = () => {
  const [activeTab, setActiveTab] = useState<"projects" | "summary">("projects");
  const { projects, allProjects, filters, setFilters, clearFilters, loading } = useProjectsData();
  const [selectedYears, setSelectedYears] = useState<number[]>(() => {
    // Default to current year and next 2 years
    return AVAILABLE_YEARS.filter(y => y >= CURRENT_YEAR && y <= CURRENT_YEAR + 2);
  });

  // Extract unique values for filters
  const uniqueClients = Array.from(new Set(allProjects.map(p => p.client))).sort();
  const uniqueRegions = Array.from(new Set(allProjects.map(p => p.region))).sort();
  const uniqueDirectors = Array.from(new Set(allProjects.map(p => p.directeur))).sort();
  const uniqueEstimators = Array.from(new Set(allProjects.map(p => p.estimateurPrincipal))).sort();

  const activeFilterCount = 
    filters.status.length +
    filters.sectors.length +
    filters.categories.length +
    filters.clients.length +
    (filters.searchText ? 1 : 0);

  const handleExport = () => {
    try {
      exportToExcel(projects);
      toast.success("Data exported successfully!");
    } catch (error) {
      toast.error("Failed to export data");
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
                  clients={uniqueClients}
                  regions={uniqueRegions}
                  directors={uniqueDirectors}
                  estimators={uniqueEstimators}
                />
                <Button onClick={handleExport} variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export to Excel
                </Button>
              </div>
            </div>

            <YearSelector
              availableYears={AVAILABLE_YEARS}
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
                  Showing {projects.length} of {allProjects.length} projects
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
            <YearSelector
              availableYears={AVAILABLE_YEARS}
              selectedYears={selectedYears}
              onYearsChange={setSelectedYears}
            />
            <SummaryDashboard projects={allProjects} selectedYears={selectedYears} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
