export type ProjectStatus = "À venir" | "Non-déposé";
export type Sector = "Eau" | "Énergie" | "Transport" | "Maritme" | "Nord";
export type Category = "A" | "B" | "C" | "D" | "E" | "NB";

export interface QuarterlyData {
  "2025-Q1": number | string;
  "2025-Q2": number | string;
  "2025-Q3": number | string;
  "2025-Q4": number | string;
  "2026-Q1": number | string;
  "2026-Q2": number | string;
  "2026-Q3": number | string;
  "2026-Q4": number | string;
  "2027-Q1": number | string;
  "2027-Q2": number | string;
  "2027-Q3": number | string;
  "2027-Q4": number | string;
  "2028-Q1": number | string;
  "2028-Q2": number | string;
  "2028-Q3": number | string;
  "2028-Q4": number | string;
  "2029-Q1": number | string;
  "2029-Q2": number | string;
  "2029-Q3": number | string;
  "2029-Q4": number | string;
  "2030-Q1": number | string;
  "2030-Q2": number | string;
  "2030-Q3": number | string;
  "2030-Q4": number | string;
  "2031-Q1": number | string;
  "2031-Q2": number | string;
  "2031-Q3": number | string;
  "2031-Q4": number | string;
  "2032-Q1": number | string;
  "2032-Q2": number | string;
  "2032-Q3": number | string;
  "2032-Q4": number | string;
}

export interface Project {
  // Core Information
  statut: ProjectStatus;
  secteur: Sector;
  noDossierInterne: string;
  provenanceDuLead: string;
  responsableDeLead: string;
  region: string;
  projetClient: string;
  client: string;
  titreProjet: string;
  sencJV: string;
  modeContractuel: string;
  contactClient: string;

  // Financial
  estimeDuProjet: string;
  montantM: number;
  partCRT: number;
  ponderation: number;
  potentiel: number;
  montantMWeighted: number;
  nb: number;

  // Team
  directeur: string;
  estimateurPrincipal: string;
  aides: string;
  visite: string;
  secretariat: string;

  // Timeline
  periodeAO: string;
  effortDeSoumission: string;
  debutDesTravaux: string;
  finDesTravaux: string;
  dateRealisationAnticipee: string;

  // Category
  categorie: Category;

  // Quarterly Data (32 columns)
  quarterly: QuarterlyData;
}

export interface FilterState {
  status: ProjectStatus[];
  sectors: Sector[];
  categories: Category[];
  clients: string[];
  regions: string[];
  directors: string[];
  estimators: string[];
  amountRange: [number, number];
  partCRTRange: [number, number];
  ponderationRange: [number, number];
  periodeAO: string[];
  quarters: string[];
  searchText: string;
}

export interface SummaryData {
  totalPotential: number;
  activeProjects: number;
  currentQuarterRevenue: number;
  corporateTarget: number;
  categoryA: QuarterlyData;
  categoryB: QuarterlyData;
  categoryC: QuarterlyData;
  totalRevenues: QuarterlyData;
  plannedRevenues: QuarterlyData;
  corporateObjectives: QuarterlyData;
  summary: QuarterlyData;
}
