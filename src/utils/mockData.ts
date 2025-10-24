import { Project, ProjectStatus, Sector, Category } from "@/types/project";

const clients = [
  "STM", "Hydro-Québec", "Ville de Montréal", "MTQ", "Ville de Québec",
  "Port de Montréal", "CDPQ Infra", "Aéroports de Montréal", "REM"
];

const regions = [
  "Montréal", "Québec", "Laval", "Longueuil", "Gatineau", "Sherbrooke",
  "Saguenay", "Trois-Rivières", "Nord du Québec"
];

const directors = [
  "Jean Tremblay", "Marie Dubois", "Pierre Gagnon", "Sophie Leblanc",
  "Marc Côté", "Julie Roy", "François Martin", "Anne Bouchard"
];

const estimators = [
  "Robert Lavoie", "Sylvie Bergeron", "Michel Gauthier", "Isabelle Morin",
  "Denis Pelletier", "Chantal Lefebvre", "André Girard", "Nathalie Richard"
];

const projectTitles = [
  "Ligne Bleu - structures auxiliaires (SA1)",
  "Ligne Bleu - structures auxiliaires (SA2)",
  "Ligne Bleu - structures auxiliaires (SA3)",
  "Ligne Bleu - stations (Pie-IX)",
  "Ligne Bleu - stations (Viau)",
  "Ligne Bleu - stations (Lacordaire)",
  "Ligne Bleu - Garage Anjou",
  "Réhabilitation du mur de soutènement - Barrage Simon-Sicard",
  "Pont Jacques-Cartier - Réfection structurale",
  "Usine de traitement des eaux - Ville de Québec",
  "Tunnel Louis-Hippolyte-La Fontaine - Rénovation",
  "Métro de Montréal - Prolongement ligne orange",
  "Autoroute 15 - Élargissement",
  "Construction du nouveau poste Hochelaga 315-25kV",
  "Réhabilitation passages hydrauliques centrale Trenche",
  "Projet éolien PPAW2",
  "Poste Marie-Victorin - Bâtiment & Fondation",
  "Poste Archambault - Terrassement",
  "Réfection des quais 41-42 et 42-43",
  "Programme d'amélioration des quais",
  "Centrale hydroélectrique - Modernisation",
  "Ligne de transmission 735kV - Nouveau tronçon",
  "Échangeur Turcot - Phase 3",
  "Station de pompage - Ville de Laval",
  "Usine d'épuration - Modernisation",
  "Pont de l'Île-aux-Tourtes - Reconstruction",
  "REM de l'Est - Tronçon central",
  "Aéroport Trudeau - Nouvelle jetée",
  "Port de Montréal - Quai 41",
  "Boulevard Métropolitain - Réfection",
  "Autoroute 440 - Reconstruction",
  "Barrage La Gabelle - Réfection",
  "Centrale Beauharnois - Modernisation turbines",
  "Ligne verte - Modernisation stations",
  "Pont Champlain - Entretien majeur",
  "Viaduc de l'Aqueduc - Reconstruction",
  "Station d'épuration Charlemagne",
  "Réservoir Côte-des-Neiges",
  "Conduite d'eau potable - Tronçon nord",
  "Usine de filtration - Ville de Québec",
  "Poste Saint-Jean 315-25kV",
  "Complexe hydroélectrique Romaine-5"
];

function generateQuarterlyData(
  startYear: number,
  startQuarter: number,
  endYear: number,
  endQuarter: number,
  totalAmount: number
): any {
  const quarterly: any = {};
  
  // Initialize all quarters to 0
  for (let year = 2025; year <= 2032; year++) {
    for (let q = 1; q <= 4; q++) {
      quarterly[`${year}-Q${q}`] = 0;
    }
  }

  // Calculate distribution
  const startQ = (startYear - 2025) * 4 + startQuarter;
  const endQ = (endYear - 2025) * 4 + endQuarter;
  const totalQuarters = endQ - startQ + 1;
  
  if (totalQuarters <= 0) return quarterly;
  
  const amountPerQuarter = totalAmount / totalQuarters;

  // Distribute amount across quarters
  for (let i = startQ; i <= endQ; i++) {
    const year = 2025 + Math.floor((i - 1) / 4);
    const quarter = ((i - 1) % 4) + 1;
    const key = `${year}-Q${quarter}`;
    
    if (i === startQ) {
      quarterly[key] = "s"; // Start marker
    } else {
      quarterly[key] = Number(amountPerQuarter.toFixed(2));
    }
  }

  return quarterly;
}

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function generateMockProjects(): Project[] {
  const projects: Project[] = [];

  const sectorDistribution: Sector[] = [
    ...Array(16).fill("Transport"),
    ...Array(10).fill("Énergie"),
    ...Array(8).fill("Eau"),
    ...Array(4).fill("Maritme"),
    ...Array(2).fill("Nord")
  ];

  const categoryDistribution: Category[] = [
    ...Array(8).fill("A"),
    ...Array(21).fill("B"),
    ...Array(6).fill("C"),
    ...Array(4).fill("D"),
    ...Array(2).fill("E"),
    "NB"
  ];

  const statusDistribution: ProjectStatus[] = [
    ...Array(29).fill("À venir"),
    ...Array(13).fill("Non-déposé")
  ];

  for (let i = 0; i < 42; i++) {
    const status = statusDistribution[i];
    const secteur = sectorDistribution[i];
    const categorie = categoryDistribution[i];
    
    // Financial calculations
    let montantM: number;
    if (categorie === "A") {
      montantM = 40 + Math.random() * 160; // 40-200M
    } else if (categorie === "B") {
      montantM = 10 + Math.random() * 190; // 10-200M
    } else if (categorie === "C") {
      montantM = 5 + Math.random() * 45; // 5-50M
    } else {
      montantM = 0.5 + Math.random() * 9.5; // 0.5-10M
    }

    const partCRT = Math.random() > 0.5 ? 1 : 0.5;
    const ponderation = [0.25, 0.33, 0.5, 0.75, 1][Math.floor(Math.random() * 5)];
    const potentiel = status === "À venir" ? 100 : 0;
    const montantMWeighted = (montantM * partCRT * (ponderation / 100)) * (potentiel / 100);

    // Timeline
    const startYear = 2025 + Math.floor(Math.random() * 4);
    const startQuarter = 1 + Math.floor(Math.random() * 4);
    const durationYears = 1 + Math.floor(Math.random() * 4);
    const endYear = startYear + durationYears;
    const endQuarter = 1 + Math.floor(Math.random() * 4);

    const quarterly = generateQuarterlyData(
      startYear,
      startQuarter,
      Math.min(endYear, 2032),
      endQuarter,
      montantMWeighted
    );

    const nb = Object.values(quarterly).filter(v => typeof v === 'number' && v > 0).length;

    projects.push({
      statut: status,
      secteur,
      noDossierInterne: `CRT-${(2025000 + i).toString()}`,
      provenanceDuLead: getRandomElement(["Appel d'offres", "Invitation", "Prospection", "Client récurrent"]),
      responsableDeLead: getRandomElement(directors),
      region: getRandomElement(regions),
      projetClient: `PC-${(10000 + i).toString()}`,
      client: getRandomElement(clients),
      titreProjet: projectTitles[i],
      sencJV: Math.random() > 0.7 ? getRandomElement(["AECOM", "WSP", "SNC-Lavalin", "Stantec"]) : "",
      modeContractuel: getRandomElement(["Clé en main", "Conception-construction", "Traditionnel", "PPP"]),
      contactClient: `${getRandomElement(["Jean", "Marie", "Pierre", "Sophie"])} ${getRandomElement(["Tremblay", "Dubois", "Gagnon"])}`,
      estimeDuProjet: montantM > 100 ? `${Math.round(montantM - 30)}-${Math.round(montantM + 30)}M$` : `${Math.round(montantM)}M$`,
      montantM: Number(montantM.toFixed(2)),
      partCRT,
      ponderation,
      potentiel,
      montantMWeighted: Number(montantMWeighted.toFixed(2)),
      nb,
      directeur: getRandomElement(directors),
      estimateurPrincipal: getRandomElement(estimators),
      aides: getRandomElements(["Assistant 1", "Assistant 2", "Assistant 3", "Assistant 4"], 2).join(", "),
      visite: Math.random() > 0.5 ? "Oui" : "Non",
      secretariat: getRandomElement(["Julie Martin", "Anne Leblanc", "Sophie Côté"]),
      periodeAO: `${startYear} Q${startQuarter}`,
      effortDeSoumission: getRandomElement(["Faible", "Moyen", "Élevé", "Très élevé"]),
      debutDesTravaux: `${startYear}-0${startQuarter * 3 - 2}`,
      finDesTravaux: `${endYear}-${String(endQuarter * 3).padStart(2, "0")}`,
      dateRealisationAnticipee: `${startYear}-${endYear}`,
      categorie,
      quarterly
    });
  }

  return projects;
}
