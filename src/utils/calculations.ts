import { Project } from "@/types";

// Helper type for quarterly aggregations
type QuarterlyMap = Record<string, number>;

export interface SummaryData {
  totalPotential: number;
  activeProjects: number;
  currentQuarterRevenue: number;
  corporateTarget: number;
  categoryA: QuarterlyMap;
  categoryB: QuarterlyMap;
  categoryC: QuarterlyMap;
  totalRevenues: QuarterlyMap;
  plannedRevenues: QuarterlyMap;
  corporateObjectives: QuarterlyMap;
  summary: QuarterlyMap;
}

export function calculateSummaryData(projects: Project[]): SummaryData {
  const categoryA: QuarterlyMap = {};
  const categoryB: QuarterlyMap = {};
  const categoryC: QuarterlyMap = {};
  const totalRevenues: QuarterlyMap = {};
  const corporateObjectives: QuarterlyMap = {};

  // Initialize all quarters
  for (let year = 2025; year <= 2032; year++) {
    for (let q = 1; q <= 4; q++) {
      const key = `${year}-Q${q}`;
      categoryA[key] = 0;
      categoryB[key] = 0;
      categoryC[key] = 0;
      totalRevenues[key] = 0;
      corporateObjectives[key] = 50; // 50M$ per quarter
    }
  }

  // Calculate sums by category from quarters array
  projects.forEach(project => {
    project.quarters.forEach(quarter => {
      const key = `${quarter.year}-${quarter.quart}`;
      const numValue = quarter.projection || 0;

      if (project.category === "A") {
        categoryA[key] = (categoryA[key] || 0) + numValue;
      } else if (project.category === "B") {
        categoryB[key] = (categoryB[key] || 0) + numValue;
      } else if (project.category === "C") {
        categoryC[key] = (categoryC[key] || 0) + numValue;
      }

      totalRevenues[key] = (totalRevenues[key] || 0) + numValue;
    });
  });

  // Calculate planned revenues (example: 80% of potential)
  const plannedRevenues: QuarterlyMap = {};
  Object.keys(totalRevenues).forEach(key => {
    plannedRevenues[key] = (totalRevenues[key] || 0) * 0.8;
  });

  // Calculate summary (ratio to corporate objectives)
  const summary: QuarterlyMap = {};
  Object.keys(totalRevenues).forEach(key => {
    const total = totalRevenues[key] || 0;
    const objective = 50;
    summary[key] = total / objective;
  });

  // Calculate total potential: montant × partCRT × ponderation × potentiel (all as percentages)
  const totalPotential = projects.reduce((sum, p) => {
    const weighted = p.montant * (p.partCRT / 100) * (p.ponderation / 100) * (p.potentiel / 100);
    return sum + weighted;
  }, 0);

  const activeProjects = projects.filter(p => p.statut === "À venir").length;

  // Current quarter revenue (Q4 2025 as example)
  const currentQuarterRevenue = totalRevenues["2025-Q4"] || 0;

  return {
    totalPotential: Number(totalPotential.toFixed(2)),
    activeProjects,
    currentQuarterRevenue: Number(currentQuarterRevenue.toFixed(2)),
    corporateTarget: 50,
    categoryA,
    categoryB,
    categoryC,
    totalRevenues,
    plannedRevenues,
    corporateObjectives,
    summary
  };
}

export function formatCurrency(value: number): string {
  return `${value.toFixed(2)}M$`;
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}
