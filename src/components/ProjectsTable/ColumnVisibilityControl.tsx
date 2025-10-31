import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Columns3, Eye, EyeOff } from "lucide-react";
import { Table } from "@tanstack/react-table";
import { Project } from "@/types";

interface ColumnVisibilityControlProps {
  table: Table<Project>;
}

export function ColumnVisibilityControl({ table }: ColumnVisibilityControlProps) {
  const [open, setOpen] = useState(false);

  // Only manage base columns (exclude quarterly columns as they're controlled by year selector)
  const baseColumns = table.getAllColumns().filter(col => !col.id.match(/^\d{4}-Q[1-4]$/));

  const visibleCount = baseColumns.filter(col => col.getIsVisible()).length;
  const totalCount = baseColumns.length;

  const handleToggleAll = (visible: boolean) => {
    baseColumns.forEach(col => col.toggleVisibility(visible));
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Columns3 className="h-4 w-4" />
          Columns
          <span className="ml-1 text-xs text-muted-foreground">
            ({visibleCount}/{totalCount})
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[280px] max-h-[500px] overflow-y-auto">
        <DropdownMenuLabel className="flex items-center justify-between py-2">
          <span className="font-semibold">Toggle Columns</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* Quick Actions */}
        <div className="px-2 py-2 space-y-1">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 h-8 text-xs justify-start gap-2"
              onClick={() => handleToggleAll(true)}
            >
              <Eye className="h-3 w-3" />
              Show All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 h-8 text-xs justify-start gap-2"
              onClick={() => handleToggleAll(false)}
            >
              <EyeOff className="h-3 w-3" />
              Hide All
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Columns List */}
        <div className="px-2 py-2">
          <div className="space-y-2">
            {baseColumns.map(column => {
              const columnDef = column.columnDef;
              const displayName = typeof columnDef.header === 'string'
                ? columnDef.header
                : column.id;

              return (
                <DropdownMenuItem
                  key={column.id}
                  className="flex items-center gap-2 px-2 py-2 cursor-pointer"
                  onSelect={(e) => {
                    e.preventDefault();
                    column.toggleVisibility(!column.getIsVisible());
                  }}
                >
                  <Checkbox
                    checked={column.getIsVisible()}
                    onCheckedChange={(checked) => {
                      column.toggleVisibility(!!checked);
                    }}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <span className="flex-1 text-sm truncate">{displayName}</span>
                </DropdownMenuItem>
              );
            })}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
