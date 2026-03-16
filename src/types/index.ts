
export interface ApiQuarter {
  id: string;
  year: number;
  quart: string;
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
  divisions: string[];
  debutTravaux: string;
  finTravaux: string;
  NB: string;
  periodeAO: string;
  estimProjet: number;
  Region: string;
  contractuelle: string;
  client?: string;
  quarters: ApiQuarter[];
}

export interface ApiProjectsResponse {
  success: boolean;
  total: number;
  data: ApiProject[];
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

export interface Division {
  id: string;
  label: string;
}

export interface Region {
  id: string;
  code: string;
}

export interface ApiRequirements {
  categories: ApiCategory[];
  secteures: ApiSector[];
  statuses: ApiStatus[];
  years: ApiYear[];
  divisions: Division[];
  regions: Region[];
}

export type Project = ApiProject;

export type Category = string;

export interface FilterState {
  status: string;
  sectors: string;
  categories: string;
  divisions: string;
  regions: string;
  debutTravaux: string;
  finTravaux: string;
  searchText: string;
  page: number;
  perPage: number;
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
