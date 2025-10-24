import * as XLSX from "xlsx";
import { Project } from "@/types/project";

export function exportToExcel(projects: Project[]) {
  // Flatten the data for Excel
  const flatData = projects.map(project => {
    const base: any = {
      "STATUT": project.statut,
      "Secteur": project.secteur,
      "No dossier interne": project.noDossierInterne,
      "TITRE DU PROJET": project.titreProjet,
      "CLIENT": project.client,
      "Région": project.region,
      "# PROJET CLIENT": project.projetClient,
      "SENC JV": project.sencJV,
      "Mode contractuel": project.modeContractuel,
      "Contact Client": project.contactClient,
      "ESTIMÉ DU PROJET": project.estimeDuProjet,
      "MONTANT M$": project.montantM,
      "Part CRT": project.partCRT,
      "Pondération": project.ponderation,
      "Potentiel": project.potentiel,
      "MONTANT M$ (Weighted)": project.montantMWeighted,
      "NB": project.nb,
      "DIRECTEUR": project.directeur,
      "ESTIMATEUR PRINCIPAL": project.estimateurPrincipal,
      "AIDES": project.aides,
      "VISITE": project.visite,
      "SECRÉTARIAT": project.secretariat,
      "Période AO": project.periodeAO,
      "Effort de soumission": project.effortDeSoumission,
      "Début des travaux": project.debutDesTravaux,
      "Fin des travaux": project.finDesTravaux,
      "DATE DE RÉALISATION ANTICIPÉE": project.dateRealisationAnticipee,
      "Catégorie": project.categorie,
      "Provenance du lead": project.provenanceDuLead,
      "Responsable de Lead": project.responsableDeLead
    };

    // Add quarterly data
    Object.entries(project.quarterly).forEach(([quarter, value]) => {
      base[quarter] = value;
    });

    return base;
  });

  // Create worksheet
  const ws = XLSX.utils.json_to_sheet(flatData);

  // Set column widths
  const colWidths = [
    { wch: 12 }, // STATUT
    { wch: 10 }, // Secteur
    { wch: 15 }, // No dossier
    { wch: 40 }, // Titre
    { wch: 20 }, // Client
    { wch: 15 }, // Région
    { wch: 15 }, // # Projet
    { wch: 15 }, // SENC
    { wch: 20 }, // Mode contractuel
    { wch: 20 }, // Contact
    { wch: 15 }, // Estimé
    { wch: 12 }, // Montant
    { wch: 10 }, // Part CRT
    { wch: 12 }, // Pondération
    { wch: 10 }, // Potentiel
    { wch: 12 }, // Montant weighted
    { wch: 8 },  // NB
    { wch: 20 }, // Directeur
    { wch: 20 }, // Estimateur
    { wch: 30 }, // Aides
    { wch: 8 },  // Visite
    { wch: 20 }, // Secrétariat
    { wch: 12 }, // Période AO
    { wch: 15 }, // Effort
    { wch: 12 }, // Début
    { wch: 12 }, // Fin
    { wch: 15 }, // Date réalisation
    { wch: 10 }, // Catégorie
    { wch: 20 }, // Provenance
    { wch: 20 }  // Responsable
  ];

  // Add quarterly columns widths
  for (let i = 0; i < 32; i++) {
    colWidths.push({ wch: 10 });
  }

  ws["!cols"] = colWidths;

  // Create workbook
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Projects");

  // Generate filename with timestamp
  const timestamp = new Date().toISOString().split("T")[0];
  const filename = `CRM_Leads_${timestamp}.xlsx`;

  // Download
  XLSX.writeFile(wb, filename);
}
