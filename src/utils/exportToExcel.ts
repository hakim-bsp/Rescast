import XLSX from "xlsx-js-style";
import { Project, ApiSummary } from "@/types";
import { fetchProjects } from "@/services/projectsService";

const headerStyle = {
  font: { bold: true, color: { rgb: "FFFFFF" }, sz: 11, name: "Calibri" },
  fill: { fgColor: { rgb: "1F4E79" } },
  alignment: { horizontal: "center", vertical: "center", wrapText: true },
  border: {
    top: { style: "thin", color: { rgb: "FFFFFF" } },
    bottom: { style: "thin", color: { rgb: "FFFFFF" } },
    left: { style: "thin", color: { rgb: "FFFFFF" } },
    right: { style: "thin", color: { rgb: "FFFFFF" } },
  },
};

const cellBorder = {
  top: { style: "thin", color: { rgb: "D6DCE4" } },
  bottom: { style: "thin", color: { rgb: "D6DCE4" } },
  left: { style: "thin", color: { rgb: "D6DCE4" } },
  right: { style: "thin", color: { rgb: "D6DCE4" } },
};

const evenRowStyle = {
  fill: { fgColor: { rgb: "D9E2F3" } },
  border: cellBorder,
  alignment: { vertical: "center" },
  font: { sz: 10, name: "Calibri" },
};

const oddRowStyle = {
  fill: { fgColor: { rgb: "EDF0F5" } },
  border: cellBorder,
  alignment: { vertical: "center" },
  font: { sz: 10, name: "Calibri" },
};

/**
 * Fetch all projects data by making paginated requests
 * @param filters Current filter values
 * @param onProgress Optional callback to report progress
 * @returns All projects data
 */
export async function fetchAllProjectsForExport(
  filters: {
    searchText: string;
    status: string;
    categories: string;
    sectors: string;
    divisions: string;
    regions: string;
    debutTravaux: string;
    finTravaux: string;
  },
  onProgress?: (current: number, total: number) => void
): Promise<Project[]> {
  const perPage = 500;
  let allProjects: Project[] = [];
  let currentPage = 1;
  let totalProjects = 0;

  // Fetch first page to get total count
  const firstResponse = await fetchProjects(
    currentPage,
    filters.searchText,
    filters.status,
    filters.categories,
    filters.sectors,
    filters.divisions,
    filters.regions,
    filters.debutTravaux,
    filters.finTravaux,
    perPage
  );

  allProjects = firstResponse.data;
  totalProjects = firstResponse.total;

  if (onProgress) {
    onProgress(allProjects.length, totalProjects);
  }

  // Calculate total pages needed
  const totalPages = Math.ceil(totalProjects / perPage);

  // Fetch remaining pages
  for (let page = 2; page <= totalPages; page++) {
    const response = await fetchProjects(
      page,
      filters.searchText,
      filters.status,
      filters.categories,
      filters.sectors,
      filters.divisions,
      filters.regions,
      filters.debutTravaux,
      filters.finTravaux,
      perPage
    );

    allProjects = [...allProjects, ...response.data];

    if (onProgress) {
      onProgress(allProjects.length, totalProjects);
    }
  }

  return allProjects;
}

export function exportToExcel(projects: Project[]) {
  const flatData = projects.map(project => {
    const base: any = {
      "ID": project.id ?? "",
      "STATUT": project.statut ?? "",
      "Secteur": project.secteur ?? "",
      "Catégorie": project.category ?? "",
      "No dossier interne": project.noDossierInterne ?? "",
      "TITRE DU PROJET": project.titreProjet ?? "",
      "CLIENT": project.client ?? "",
      "Divisions": project.divisions?.join(", ") ?? "",
      "MONTANT M$": project.montant ?? "",
      "Part CRT": project.partCRT != null ? `${project.partCRT.toFixed(0)}%` : "",
      "Pondération": project.ponderation != null ? `${project.ponderation.toFixed(0)}%` : "",
      "Potentiel": project.potentiel != null ? `${project.potentiel.toFixed(0)}%` : "",
      "Début Travaux": project.debutTravaux ?? "",
      "Fin Travaux": project.finTravaux ?? "",
      "NB": project.NB ?? "",
      "Période AO": project.periodeAO ?? "",
      "Estim. Projet M$": project.estimProjet ?? "",
      "Région": project.Region ?? "",
      "Mode Contractuel": project.contractuelle ?? "",
    };

    project.quarters.forEach(quarter => {
      const key = `${quarter.year}-${quarter.quart}`;
      base[key] = quarter.projection ?? "";
    });

    return base;
  });

  // Create worksheet
  const ws = XLSX.utils.json_to_sheet(flatData);

  // Get range
  const range = XLSX.utils.decode_range(ws["!ref"] || "A1");
  const colCount = range.e.c + 1;
  const rowCount = range.e.r + 1;

  // Style header row
  for (let c = 0; c <= range.e.c; c++) {
    const cellRef = XLSX.utils.encode_cell({ r: 0, c });
    if (ws[cellRef]) {
      ws[cellRef].s = headerStyle;
    }
  }

  // Style data rows with alternating colors
  for (let r = 1; r < rowCount; r++) {
    const style = r % 2 === 0 ? evenRowStyle : oddRowStyle;
    for (let c = 0; c <= range.e.c; c++) {
      const cellRef = XLSX.utils.encode_cell({ r, c });
      if (!ws[cellRef]) {
        ws[cellRef] = { v: "", t: "s" };
      }
      ws[cellRef].s = { ...style };
    }
  }

  // Set column widths
  const colWidths = [
    { wch: 20 }, // ID
    { wch: 12 }, // STATUT
    { wch: 15 }, // Secteur
    { wch: 10 }, // Catégorie
    { wch: 15 }, // No dossier
    { wch: 40 }, // Titre
    { wch: 25 }, // Client
    { wch: 30 }, // Divisions
    { wch: 12 }, // Montant
    { wch: 10 }, // Part CRT
    { wch: 12 }, // Pondération
    { wch: 10 }, // Potentiel
    { wch: 15 }, // Début Travaux
    { wch: 15 }, // Fin Travaux
    { wch: 10 }, // NB
    { wch: 15 }, // Période AO
    { wch: 15 }, // Estim. Projet M$
    { wch: 15 }, // Région
    { wch: 18 }, // Mode Contractuel
  ];

  // Add quarterly column widths
  for (let i = colWidths.length; i < colCount; i++) {
    colWidths.push({ wch: 12 });
  }

  ws["!cols"] = colWidths;

  // Set row height for header
  ws["!rows"] = [{ hpt: 30 }];

  // Auto-filter on headers
  ws["!autofilter"] = { ref: XLSX.utils.encode_range(range) };

  // Create workbook
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Projects");

  // Generate filename with timestamp
  const timestamp = new Date().toISOString().split("T")[0];
  const filename = `CRM_Leads_${timestamp}.xlsx`;

  // Download
  XLSX.writeFile(wb, filename);
}

// --- Summary Dashboard Export ---

const summaryBoldRowStyle = {
  font: { bold: true, sz: 11, name: "Calibri", color: { rgb: "1F4E79" } },
  fill: { fgColor: { rgb: "BDD7EE" } },
  border: cellBorder,
  alignment: { vertical: "center" as const },
};

const summaryRowStyle = {
  font: { bold: true, sz: 11, name: "Calibri", color: { rgb: "FFFFFF" } },
  fill: { fgColor: { rgb: "2E75B6" } },
  border: cellBorder,
  alignment: { horizontal: "center" as const, vertical: "center" as const },
};

const kpiLabelStyle = {
  font: { bold: true, sz: 11, name: "Calibri", color: { rgb: "1F4E79" } },
  fill: { fgColor: { rgb: "D9E2F3" } },
  border: cellBorder,
  alignment: { vertical: "center" as const },
};

const kpiValueStyle = {
  font: { bold: true, sz: 14, name: "Calibri", color: { rgb: "1F4E79" } },
  fill: { fgColor: { rgb: "D9E2F3" } },
  border: cellBorder,
  alignment: { horizontal: "center" as const, vertical: "center" as const },
};

export function exportSummaryToExcel(summary: ApiSummary, selectedYears: number[]) {
  const ws: XLSX.WorkSheet = {};
  let currentRow = 0;

  const getValue = (yearlyData: any, year: number, quarter: string): number => {
    return yearlyData?.[year.toString()]?.[quarter] || 0;
  };

  // --- KPI Section ---
  const kpis = [
    { label: "Total NB", value: summary.totalNB },
    { label: "Total Revenue", value: `${summary.totalRevenue.toFixed(2)} M$` },
    { label: "Total NB Revenue", value: summary.totalNbRevenue.toFixed(2) },
  ];

  // KPI title
  ws[XLSX.utils.encode_cell({ r: currentRow, c: 0 })] = { v: "Key Performance Indicators", t: "s", s: headerStyle };
  for (let c = 1; c <= 5; c++) {
    ws[XLSX.utils.encode_cell({ r: currentRow, c })] = { v: "", t: "s", s: headerStyle };
  }
  ws["!merges"] = [{ s: { r: currentRow, c: 0 }, e: { r: currentRow, c: 5 } }];
  currentRow++;

  kpis.forEach((kpi, i) => {
    const col = i * 2;
    ws[XLSX.utils.encode_cell({ r: currentRow, c: col })] = { v: kpi.label, t: "s", s: kpiLabelStyle };
    ws[XLSX.utils.encode_cell({ r: currentRow, c: col + 1 })] = {
      v: kpi.value, t: typeof kpi.value === "number" ? "n" : "s", s: kpiValueStyle,
    };
  });
  currentRow += 2; // blank row gap

  // --- Quarterly Table Section ---
  const quarters = ["Q1", "Q2", "Q3", "Q4"];
  const totalCols = 1 + selectedYears.length * 4; // metric col + year quarters

  // Year header row
  ws[XLSX.utils.encode_cell({ r: currentRow, c: 0 })] = { v: "Metric", t: "s", s: headerStyle };
  const merges = ws["!merges"] || [];
  selectedYears.forEach((year, yi) => {
    const startCol = 1 + yi * 4;
    for (let q = 0; q < 4; q++) {
      ws[XLSX.utils.encode_cell({ r: currentRow, c: startCol + q })] = { v: q === 0 ? year : "", t: q === 0 ? "n" : "s", s: headerStyle };
    }
    merges.push({ s: { r: currentRow, c: startCol }, e: { r: currentRow, c: startCol + 3 } });
  });
  ws["!merges"] = merges;
  currentRow++;

  // Quarter sub-header row
  ws[XLSX.utils.encode_cell({ r: currentRow, c: 0 })] = { v: "", t: "s", s: headerStyle };
  selectedYears.forEach((_, yi) => {
    const startCol = 1 + yi * 4;
    quarters.forEach((q, qi) => {
      ws[XLSX.utils.encode_cell({ r: currentRow, c: startCol + qi })] = { v: q, t: "s", s: headerStyle };
    });
  });
  currentRow++;

  // Data rows
  const dataRows = [
    { label: "Potentiel A", data: summary.PotentielA, isBold: false },
    { label: "Potentiel B", data: summary.PotentielB, isBold: false },
    { label: "Potentiel C", data: summary.PotentielC, isBold: false },
    { label: "Revenus potentiels", data: summary.PotentielRevenue, isBold: true },
    { label: "Revenus planifiés", data: summary.PlannedRevenue, isBold: false },
    { label: "Objectifs corporatifs", data: summary.CorporateObjectives, isBold: false },
  ];

  dataRows.forEach((row, rowIdx) => {
    const baseStyle = row.isBold ? summaryBoldRowStyle : (rowIdx % 2 === 0 ? evenRowStyle : oddRowStyle);
    const labelStyle = row.isBold
      ? { ...summaryBoldRowStyle, font: { ...summaryBoldRowStyle.font, bold: true } }
      : { ...baseStyle, font: { ...baseStyle.font, bold: true } };

    ws[XLSX.utils.encode_cell({ r: currentRow, c: 0 })] = { v: row.label, t: "s", s: labelStyle };

    selectedYears.forEach((year, yi) => {
      const startCol = 1 + yi * 4;
      quarters.forEach((q, qi) => {
        const val = getValue(row.data, year, q);
        ws[XLSX.utils.encode_cell({ r: currentRow, c: startCol + qi })] = {
          v: val, t: "n", s: { ...baseStyle, alignment: { horizontal: "center", vertical: "center" } },
        };
      });
    });
    currentRow++;
  });

  // Sommaire row
  ws[XLSX.utils.encode_cell({ r: currentRow, c: 0 })] = { v: "Sommaire (ratio)", t: "s", s: summaryRowStyle };
  selectedYears.forEach((year, yi) => {
    const startCol = 1 + yi * 4;
    const yearTotal =
      getValue(summary.PotentielRevenue, year, "Q1") +
      getValue(summary.PotentielRevenue, year, "Q2") +
      getValue(summary.PotentielRevenue, year, "Q3") +
      getValue(summary.PotentielRevenue, year, "Q4");

    // Merge the 4 quarter cells for this year
    ws[XLSX.utils.encode_cell({ r: currentRow, c: startCol })] = {
      v: yearTotal, t: "n",
      s: summaryRowStyle,
      z: "0.00",
    };
    for (let q = 1; q < 4; q++) {
      ws[XLSX.utils.encode_cell({ r: currentRow, c: startCol + q })] = { v: "", t: "s", s: summaryRowStyle };
    }
    merges.push({ s: { r: currentRow, c: startCol }, e: { r: currentRow, c: startCol + 3 } });
  });

  // Set ref range
  ws["!ref"] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: currentRow, c: totalCols - 1 } });

  // Column widths
  const colWidths: { wch: number }[] = [{ wch: 25 }];
  for (let i = 1; i < totalCols; i++) {
    colWidths.push({ wch: 14 });
  }
  ws["!cols"] = colWidths;

  // Row heights
  const rowHeights: any[] = [];
  for (let r = 0; r <= currentRow; r++) {
    rowHeights.push({ hpt: 28 });
  }
  ws["!rows"] = rowHeights;

  // Create workbook
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Summary");

  const timestamp = new Date().toISOString().split("T")[0];
  XLSX.writeFile(wb, `CRM_Summary_${timestamp}.xlsx`);
}
