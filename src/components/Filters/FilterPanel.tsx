import { useState } from "react";
import { X, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterState, Category } from "@/types";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRequirements } from "@/hooks/useRequirements";

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: Partial<FilterState>) => void;
  onClearFilters: () => void;
  clients: string[];
}

export function FilterPanel({
  filters,
  onFiltersChange,
  onClearFilters,
  clients
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["status", "sector"]);

  // Fetch requirements data from API
  const { categories, sectors, statuses, loading: requirementsLoading } = useRequirements();

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const activeFilterCount =
    (filters.status ? 1 : 0) +
    (filters.sectors ? 1 : 0) +
    (filters.categories ? 1 : 0) +
    (filters.clients ? 1 : 0) +
    (filters.searchText ? 1 : 0);

  const categoryColors: Record<string, string> = {
    "A": "bg-green-500",
    "B": "bg-blue-500",
    "C": "bg-yellow-500",
    "D": "bg-orange-500",
    "E": "bg-red-500",
    "NB": "bg-gray-500",
    "W": "bg-purple-500",
    "L": "bg-indigo-500"
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="gap-2"
      >
        <Filter className="h-4 w-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="ml-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </Button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-card border-l shadow-lg z-50 overflow-y-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filters</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Search */}
        <div>
          <Label>Search</Label>
          <Input
            placeholder="Search projects..."
            value={filters.searchText}
            onChange={(e) => onFiltersChange({ searchText: e.target.value })}
            className="mt-2"
          />
        </div>

        {/* Status Filter */}
        <FilterSection
          title="Status"
          isExpanded={expandedSections.includes("status")}
          onToggle={() => toggleSection("status")}
        >
          {requirementsLoading ? (
            <div className="text-sm text-muted-foreground">Loading statuses...</div>
          ) : (
            <select
              value={filters.status}
              onChange={(e) => onFiltersChange({ status: e.target.value })}
              className="w-full p-2 border rounded-md bg-background"
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.label}
                </option>
              ))}
            </select>
          )}
        </FilterSection>

        {/* Sector Filter */}
        <FilterSection
          title="Sector"
          isExpanded={expandedSections.includes("sector")}
          onToggle={() => toggleSection("sector")}
        >
          {requirementsLoading ? (
            <div className="text-sm text-muted-foreground">Loading sectors...</div>
          ) : (
            <select
              value={filters.sectors}
              onChange={(e) => onFiltersChange({ sectors: e.target.value })}
              className="w-full p-2 border rounded-md bg-background"
            >
              <option value="">All Sectors</option>
              {sectors.map((sector) => (
                <option key={sector.id} value={sector.id}>
                  {sector.label}
                </option>
              ))}
            </select>
          )}
        </FilterSection>

        {/* Category Filter */}
        <FilterSection
          title="Category"
          isExpanded={expandedSections.includes("category")}
          onToggle={() => toggleSection("category")}
        >
          {requirementsLoading ? (
            <div className="text-sm text-muted-foreground">Loading categories...</div>
          ) : (
            <select
              value={filters.categories}
              onChange={(e) => onFiltersChange({ categories: e.target.value })}
              className="w-full p-2 border rounded-md bg-background"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  <span className={cn("inline-block h-2 w-2 rounded-full mr-2", categoryColors[category.label])} />
                  {category.label}
                </option>
              ))}
            </select>
          )}
        </FilterSection>

        <div className="pt-4 border-t">
          <Button
            variant="outline"
            onClick={onClearFilters}
            className="w-full"
          >
            Clear All Filters
          </Button>
        </div>
      </div>
    </div>
  );
}

function FilterSection({
  title,
  isExpanded,
  onToggle,
  children
}: {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border rounded-lg">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 hover:bg-accent transition-colors"
      >
        <span className="font-medium text-sm">{title}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform",
            isExpanded && "transform rotate-180"
          )}
        />
      </button>
      {isExpanded && (
        <div className="p-3 pt-0 border-t">
          {children}
        </div>
      )}
    </div>
  );
}
