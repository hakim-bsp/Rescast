import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef
} from "@tanstack/react-table";
import { Project } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectsTableProps {
  projects: Project[];
  selectedYears: number[];
}

export function ProjectsTable({ projects, selectedYears }: ProjectsTableProps) {

  const columns = useMemo<ColumnDef<Project>[]>(() => {
    const cols: ColumnDef<Project>[] = [
      {
        accessorKey: "statut",
        header: "STATUT",
        cell: ({ row }) => (
          <span className={cn(
            "px-2 py-1 rounded text-xs font-medium whitespace-nowrap",
            row.original.statut === "À venir"
              ? "bg-success/10 text-success"
              : "bg-muted text-muted-foreground"
          )}>
            {row.original.statut}
          </span>
        ),
        size: 120,
        minSize: 120,
        maxSize: 120
      },
      {
        accessorKey: "secteur",
        header: "Secteur",
        size: 100
      },
      {
        accessorKey: "titreProjet",
        header: "TITRE DU PROJET",
        size: 400,
        minSize: 400,
        maxSize: 600
      },
      {
        accessorKey: "client",
        header: "CLIENT",
        size: 150
      },
      {
        accessorKey: "categorie",
        header: "Catégorie",
        cell: ({ row }) => {
          const colors: Record<string, string> = {
            "A": "bg-green-500",
            "B": "bg-blue-500",
            "C": "bg-yellow-500",
            "D": "bg-orange-500",
            "E": "bg-red-500",
            "NB": "bg-gray-500"
          };
          return (
            <div className="flex items-center gap-2">
              <span className={cn("h-3 w-3 rounded-full", colors[row.original.categorie])} />
              <span>{row.original.categorie}</span>
            </div>
          );
        },
        size: 100
      },
      {
        accessorKey: "montantM",
        header: "MONTANT M$",
        cell: ({ row }) => `${row.original.montantM.toFixed(2)}M$`,
        size: 120
      },
      {
        accessorKey: "estimeDuProjet",
        header: "ESTIMÉ DU PROJET",
        size: 150
      },
      {
        accessorKey: "directeur",
        header: "DIRECTEUR",
        size: 150
      },
      {
        accessorKey: "estimateurPrincipal",
        header: "ESTIMATEUR PRINCIPAL",
        size: 150
      },
      {
        accessorKey: "region",
        header: "Région",
        size: 120
      },
      {
        accessorKey: "periodeAO",
        header: "Période AO",
        size: 120
      },
      {
        accessorKey: "dateRealisationAnticipee",
        header: "DATE RÉALISATION",
        size: 120
      },
      {
        accessorKey: "partCRT",
        header: "Part CRT",
        cell: ({ row }) => row.original.partCRT.toFixed(2),
        size: 100
      },
      {
        accessorKey: "ponderation",
        header: "Pondération",
        cell: ({ row }) => row.original.ponderation.toFixed(2),
        size: 100
      },
      {
        accessorKey: "potentiel",
        header: "Potentiel",
        cell: ({ row }) => `${row.original.potentiel}%`,
        size: 100
      }
    ];

    // Add quarterly columns only for selected years
    selectedYears.forEach(year => {
      [1, 2, 3, 4].forEach(quarter => {
        const key = `${year}-Q${quarter}`;
        cols.push({
          id: key,
          accessorFn: (row) => row.quarterly[key as keyof typeof row.quarterly],
          header: `${year} Q${quarter}`,
          cell: ({ getValue }) => {
            const value = getValue();
            if (value === "s") return <span className="text-success font-semibold">s</span>;
            if (typeof value === "number" && value > 0) return value.toFixed(2);
            return "";
          },
          size: 80
        });
      });
    });

    return cols;
  }, [selectedYears]);

  const table = useReactTable({
    data: projects,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <div className="overflow-x-auto border rounded-lg">
      <table className="text-sm" style={{ tableLayout: "fixed", width: "100%" }}>
        <thead className="bg-accent sticky top-0 z-10">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  style={{ width: header.getSize() }}
                  className="px-4 py-3 text-left font-semibold border-r last:border-r-0 whitespace-nowrap"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row, idx) => (
            <tr
              key={row.id}
              className={cn(
                "hover:bg-surface-hover transition-colors",
                idx % 2 === 0 ? "bg-background" : "bg-surface"
              )}
            >
              {row.getVisibleCells().map(cell => (
                <td
                  key={cell.id}
                  style={{ width: cell.column.getSize() }}
                  className="px-4 py-3 border-r last:border-r-0"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {projects.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No projects found. Try adjusting your filters.
        </div>
      )}
    </div>
  );
}
