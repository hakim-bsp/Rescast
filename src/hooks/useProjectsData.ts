import { useState, useEffect, useCallback } from "react";
import { Project, FilterState } from "@/types";
import { fetchProjects } from "@/services/projectsService";

const initialFilters: FilterState = {
  status: "",
  sectors: "",
  categories: "",
  divisions: "",
  regions: "",
  debutTravaux: "",
  finTravaux: "",
  searchText: "",
  page: 1,
  perPage: 20
};

export function useProjectsData() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // Fetch projects whenever filters change (server-side filtering)
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const response = await fetchProjects(
          filters.page,
          filters.searchText,
          filters.status,
          filters.categories,
          filters.sectors,
          filters.divisions,
          filters.regions,
          filters.debutTravaux,
          filters.finTravaux,
          filters.perPage
        );
        setProjects(response.data);
        setTotal(response.total);
      } catch (error) {
        console.error("Error loading projects:", error);
        setProjects([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, [filters]);

  // Update filters and reset to page 1
  const updateFilters = useCallback((newFilters: Partial<FilterState>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      // Reset to page 1 when filters change (unless page is explicitly set)
      page: newFilters.page !== undefined ? newFilters.page : 1
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  return {
    projects,
    total,
    filters,
    setFilters: updateFilters,
    clearFilters,
    loading
  };
}
