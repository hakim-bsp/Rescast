import { Project, QuarterlyData, SummaryData } from "@/types/project";

export function calculateSummaryData(projects: Project[]): SummaryData {
  const categoryA: Partial<QuarterlyData> = {};
  const categoryB: Partial<QuarterlyData> = {};
  const categoryC: Partial<QuarterlyData> = {};
  const totalRevenues: Partial<QuarterlyData> = {};
  const corporateObjectives: Partial<QuarterlyData> = {};

  // Initialize all quarters
  for (let year = 2025; year <= 2032; year++) {
    for (let q = 1; q <= 4; q++) {
      const key = `${year}-Q${q}` as keyof QuarterlyData;
      categoryA[key] = 0;
      categoryB[key] = 0;
      categoryC[key] = 0;
      totalRevenues[key] = 0;
      corporateObjectives[key] = 50; // 50M$ per quarter
    }
  }

  // Calculate sums by category
  projects.forEach(project => {
    Object.entries(project.quarterly).forEach(([quarter, value]) => {
      const numValue = typeof value === 'number' ? value : 0;
      const key = quarter as keyof QuarterlyData;

      if (project.categorie === "A") {
        categoryA[key] = (categoryA[key] as number) + numValue;
      } else if (project.categorie === "B") {
        categoryB[key] = (categoryB[key] as number) + numValue;
      } else if (project.categorie === "C") {
        categoryC[key] = (categoryC[key] as number) + numValue;
      }

      totalRevenues[key] = (totalRevenues[key] as number) + numValue;
    });
  });

  // Calculate planned revenues (example: 80% of potential)
  const plannedRevenues: Partial<QuarterlyData> = {};
  Object.keys(totalRevenues).forEach(key => {
    plannedRevenues[key as keyof QuarterlyData] = (totalRevenues[key as keyof QuarterlyData] as number) * 0.8;
  });

  // Calculate summary (ratio to corporate objectives)
  const summary: Partial<QuarterlyData> = {};
  Object.keys(totalRevenues).forEach(key => {
    const total = totalRevenues[key as keyof QuarterlyData] as number;
    const objective = 50;
    summary[key as keyof QuarterlyData] = total / objective;
  });

  const totalPotential = projects.reduce((sum, p) => sum + p.montantMWeighted, 0);
  const activeProjects = projects.filter(p => p.statut === "À venir").length;
  
  // Current quarter revenue (Q4 2025 as example)
  const currentQuarterRevenue = totalRevenues["2025-Q4"] as number || 0;

  return {
    totalPotential: Number(totalPotential.toFixed(2)),
    activeProjects,
    currentQuarterRevenue: Number(currentQuarterRevenue.toFixed(2)),
    corporateTarget: 50,
    categoryA: categoryA as QuarterlyData,
    categoryB: categoryB as QuarterlyData,
    categoryC: categoryC as QuarterlyData,
    totalRevenues: totalRevenues as QuarterlyData,
    plannedRevenues: plannedRevenues as QuarterlyData,
    corporateObjectives: corporateObjectives as QuarterlyData,
    summary: summary as QuarterlyData
  };
}

export function formatCurrency(value: number): string {
  return `${value.toFixed(2)}M$`;
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}
