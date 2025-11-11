
export interface ApiQuarter {
  id: string;
  year: number;
  quart: string; // "Q1", "Q2", "Q3", "Q4"
  projection: number;
}

export interface ApiProject {
  id: string;
  titreProjet: string;
  statut: string;
  secteur: string;
  category: string;
  noDossierInterne: string;
  partCRT: number;
  ponderation: number;
  potentiel: number;
  montant: number;
  debutTravaux: string;
  finTravaux: string;
  NB: string;
  periodeAO: string;
  estimProjet: number;
  Region: string;
  contractuelle: string;
  client?: string; // Made optional in case it's not always present
  quarters: ApiQuarter[];
}

export interface ApiCategory {
  id: string;
  label: string;
}

export interface ApiSector {
  id: string;
  label: string;
}

export interface ApiStatus {
  id: string;
  label: string;
}

export interface ApiYear {
  id: string;
  label: number;
}

export interface ApiRequirements {
  categories: ApiCategory[];
  secteures: ApiSector[]; // Note: typo in API response "secteures"
  statuses: ApiStatus[];
  years: ApiYear[];
}

export type Project = ApiProject;

export type Category = string;

export interface FilterState {
  status: string; // Single status for API filtering
  sectors: string; // Single sector for API filtering
  categories: string; // Single category for API filtering
  searchText: string;
  page: number; // For pagination
}

export interface QuarterlyData {
  Q1: number;
  Q2: number;
  Q3: number;
  Q4: number;
}

export interface YearlyQuarterlyData {
  [year: string]: QuarterlyData;
}

export interface ApiSummary {
  PotentielA: YearlyQuarterlyData;
  PotentielB: YearlyQuarterlyData;
  PotentielC: YearlyQuarterlyData;
  PotentielRevenue: YearlyQuarterlyData;
  PlannedRevenue: YearlyQuarterlyData;
  CorporateObjectives: YearlyQuarterlyData;
  totalNB: number;
  totalRevenue: number;
  totalNbRevenue: number;
}
