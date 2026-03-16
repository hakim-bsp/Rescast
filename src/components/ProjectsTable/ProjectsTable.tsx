import { useMemo, useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
  VisibilityState
} from "@tanstack/react-table";
import { Project } from "@/types";
import { cn } from "@/lib/utils";
import { ColumnVisibilityControl } from "./ColumnVisibilityControl";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

interface ProjectsTableProps {
  projects: Project[];
  selectedYears: number[];
  currentPage: number;
  totalProjects: number;
  perPage: number;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
}

export function ProjectsTable({ projects, selectedYears, currentPage, totalProjects, perPage, onPageChange, onPerPageChange }: ProjectsTableProps) {

  console.log(projects);

  // Column visibility state with localStorage persistence
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(() => {
    const saved = localStorage.getItem("projectsTableColumnVisibility");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {};
      }
    }
    return {};
  });

  // Persist column visibility to localStorage
  useEffect(() => {
    localStorage.setItem("projectsTableColumnVisibility", JSON.stringify(columnVisibility));
  }, [columnVisibility]);

  const columns = useMemo<ColumnDef<Project>[]>(() => {
    const cols: ColumnDef<Project>[] = [
      {
        accessorKey: "statut",
        header: "Statut",
        cell: ({ row }) => (
          <span className={cn(
            "inline-block px-2 py-1 rounded text-xs font-medium break-words text-center",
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
        accessorKey: "category",
        header: "Catégorie",
        cell: ({ row }) => {
          const colors: Record<string, string> = {
            "A": "bg-green-500",
            "B": "bg-blue-500",
            "C": "bg-yellow-500",
            "D": "bg-orange-500",
            "E": "bg-red-500",
            "NB": "bg-gray-500",
            "W": "bg-purple-500",
            "L": "bg-indigo-500"
          };
          return (
            <div className="flex items-center gap-2">
              <span className={cn("h-3 w-3 rounded-full", colors[row.original.category])} />
              <span>{row.original.category}</span>
            </div>
          );
        },
        size: 100
      },
      {
        accessorKey: "titreProjet",
        header: "Nom de l'Projet",
        size: 400,
        minSize: 400,
        maxSize: 600
      },
      {
        accessorKey: "client",
        header: "Client",
        size: 150
      },
      {
        accessorKey: "divisions",
        header: "Divisions",
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.divisions?.map((div, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium whitespace-nowrap"
              >
                {div}
              </span>
            ))}
          </div>
        ),
        size: 180
      },
      {
        accessorKey: "noDossierInterne",
        header: "No Projet",
        size: 120
      },
      {
        accessorKey: "montant",
        header: "Montant M$",
        cell: ({ row }) => `${Number(row.original.montant).toFixed(2)}M$`,
        size: 120
      },
      {
        accessorKey: "partCRT",
        header: "Part CRT",
        cell: ({ row }) => `${Number(row.original.partCRT).toFixed(0)}%`,
        size: 100
      },
      {
        accessorKey: "ponderation",
        header: "Pondération",
        cell: ({ row }) => `${Number(row.original.ponderation).toFixed(0)}%`,
        size: 100
      },
      {
        accessorKey: "potentiel",
        header: "Potentiel",
        cell: ({ row }) => `${Number(row.original.potentiel).toFixed(0)}%`,
        size: 100
      },
      {
        accessorKey: "debutTravaux",
        header: "Début Travaux",
        size: 120
      },
      {
        accessorKey: "finTravaux",
        header: "Fin Travaux",
        size: 120
      },
      {
        accessorKey: "NB",
        header: "NB",
        size: 80
      },
      {
        accessorKey: "periodeAO",
        header: "Période AO",
        size: 120
      },
      {
        accessorKey: "estimProjet",
        header: "Montant Pondéré (M$)",
        cell: ({ row }) => row.original.estimProjet ? `${Number(row.original.estimProjet).toFixed(2)}M$` : "",
        size: 175
      },
      {
        accessorKey: "Region",
        header: "Région",
        size: 120
      },
      {
        accessorKey: "contractuelle",
        header: "Mode Contractuel",
        size: 150
      }
    ];

    // Add quarterly columns only for selected years
    selectedYears.forEach(year => {
      [1, 2, 3, 4].forEach(quarter => {
        const key = `${year}-Q${quarter}`;
        cols.push({
          id: key,
          accessorFn: (row) => {
            const q = row.quarters.find(q => q.year === year && q.quart === `Q${quarter}`);
            return q?.projection || 0;
          },
          header: `${year} Q${quarter}`,
          cell: ({ getValue }) => {
            const value = getValue() as number;
            if (value > 0) return value.toFixed(2);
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
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnVisibility
    },
    onColumnVisibilityChange: setColumnVisibility,
    enableHiding: true
  });

  return (
    <div className="flex flex-col h-[calc(100vh-220px)]">
      {/* Toolbar */}
      <div className="flex items-center justify-end gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Show per page:</span>
          <Select value={perPage.toString()} onValueChange={(value) => onPerPageChange(Number(value))}>
            <SelectTrigger className="w-[80px] h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <ColumnVisibilityControl table={table} />
      </div>

      {/* Table Container - Flexible height */}
      <div className="flex-1 flex flex-col border rounded-lg overflow-hidden min-h-0">
        <div className="flex-1 overflow-x-auto overflow-y-auto">
          <table className="text-sm relative w-full" style={{ tableLayout: "fixed" }}>
            <thead className="bg-accent sticky top-0 z-20 shadow-sm">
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

        {/* Pagination Controls - Sticky at bottom */}
        <div className="border-t bg-muted/30 px-4 py-3 mt-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-medium text-foreground">{((currentPage - 1) * perPage) + 1}</span> to{" "}
                <span className="font-medium text-foreground">
                  {Math.min(currentPage * perPage, totalProjects)}
                </span> of{" "}
                <span className="font-medium text-foreground">{totalProjects}</span> results
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(1)}
                disabled={currentPage === 1}
                className="h-8 w-8 p-0"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-8 px-3"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>

              <div className="flex items-center gap-1">
                <span className="text-sm text-muted-foreground">Page</span>
                <div className="flex items-center justify-center min-w-[80px] h-8 px-3 rounded-md border bg-background text-sm font-medium">
                  {currentPage} of {Math.ceil(totalProjects / perPage)}
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= Math.ceil(totalProjects / perPage)}
                className="h-8 px-3"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(Math.ceil(totalProjects / perPage))}
                disabled={currentPage >= Math.ceil(totalProjects / perPage)}
                className="h-8 w-8 p-0"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
