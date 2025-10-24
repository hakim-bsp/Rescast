import { useState, useMemo, useEffect } from "react";
import { Project, FilterState } from "@/types/project";
import { fetchProjects } from "@/services/projectsService";

const initialFilters: FilterState = {
  status: [],
  sectors: [],
  categories: [],
  clients: [],
  regions: [],
  directors: [],
  estimators: [],
  amountRange: [0, 400],
  partCRTRange: [0, 1],
  ponderationRange: [0, 1],
  periodeAO: [],
  quarters: [],
  searchText: ""
};

export function useProjectsData() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  useEffect(() => {
    const loadProjects = async () => {
      setLoading(true);
      const data = await fetchProjects();
      setProjects(data);
      setLoading(false);
    };
    
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(project.statut)) {
        return false;
      }

      // Sector filter
      if (filters.sectors.length > 0 && !filters.sectors.includes(project.secteur)) {
        return false;
      }

      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(project.categorie)) {
        return false;
      }

      // Client filter
      if (filters.clients.length > 0 && !filters.clients.includes(project.client)) {
        return false;
      }

      // Region filter
      if (filters.regions.length > 0 && !filters.regions.includes(project.region)) {
        return false;
      }

      // Director filter
      if (filters.directors.length > 0 && !filters.directors.includes(project.directeur)) {
        return false;
      }

      // Estimator filter
      if (filters.estimators.length > 0 && !filters.estimators.includes(project.estimateurPrincipal)) {
        return false;
      }

      // Amount range filter
      if (project.montantM < filters.amountRange[0] || project.montantM > filters.amountRange[1]) {
        return false;
      }

      // Part CRT range filter
      if (project.partCRT < filters.partCRTRange[0] || project.partCRT > filters.partCRTRange[1]) {
        return false;
      }

      // Ponderation range filter
      if (project.ponderation < filters.ponderationRange[0] || project.ponderation > filters.ponderationRange[1]) {
        return false;
      }

      // Search text
      if (filters.searchText) {
        const searchLower = filters.searchText.toLowerCase();
        const matches = 
          project.titreProjet.toLowerCase().includes(searchLower) ||
          project.client.toLowerCase().includes(searchLower) ||
          project.projetClient.toLowerCase().includes(searchLower) ||
          project.noDossierInterne.toLowerCase().includes(searchLower);
        
        if (!matches) return false;
      }

      return true;
    });
  }, [projects, filters]);

  return {
    projects: filteredProjects,
    allProjects: projects,
    filters,
    setFilters,
    clearFilters: () => setFilters(initialFilters),
    loading
  };
}
