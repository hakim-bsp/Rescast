import * as XLSX from "xlsx";
import { Project } from "@/types";

export function exportToExcel(projects: Project[]) {
  // Flatten the data for Excel
  const flatData = projects.map(project => {
    const base: any = {
      "ID": project.id,
      "STATUT": project.statut,
      "Secteur": project.secteur,
      "Catégorie": project.category,
      "No dossier interne": project.noDossierInterne,
      "TITRE DU PROJET": project.titreProjet,
      "CLIENT": project.client,
      "MONTANT M$": project.montant,
      "Part CRT": `${project.partCRT.toFixed(0)}%`,
      "Pondération": `${project.ponderation.toFixed(0)}%`,
      "Potentiel": `${project.potentiel.toFixed(0)}%`
    };

    // Add quarterly data from quarters array
    project.quarters.forEach(quarter => {
      const key = `${quarter.year}-${quarter.quart}`;
      base[key] = quarter.projection;
    });

    return base;
  });

  // Create worksheet
  const ws = XLSX.utils.json_to_sheet(flatData);

  // Set column widths
  const colWidths = [
    { wch: 20 }, // ID
    { wch: 12 }, // STATUT
    { wch: 15 }, // Secteur
    { wch: 10 }, // Catégorie
    { wch: 15 }, // No dossier
    { wch: 40 }, // Titre
    { wch: 25 }, // Client
    { wch: 12 }, // Montant
    { wch: 10 }, // Part CRT
    { wch: 12 }, // Pondération
    { wch: 10 }  // Potentiel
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
