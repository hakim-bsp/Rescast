import { useState } from "react";
import { X, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterState, ProjectStatus, Sector, Category } from "@/types/project";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  clients: string[];
  regions: string[];
  directors: string[];
  estimators: string[];
}

export function FilterPanel({
  filters,
  onFiltersChange,
  onClearFilters,
  clients,
  regions,
  directors,
  estimators
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["status", "sector"]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const activeFilterCount = 
    filters.status.length +
    filters.sectors.length +
    filters.categories.length +
    filters.clients.length +
    filters.regions.length +
    filters.directors.length +
    filters.estimators.length +
    (filters.searchText ? 1 : 0);

  const statuses: ProjectStatus[] = ["À venir", "Non-déposé"];
  const sectors: Sector[] = ["Eau", "Énergie", "Transport", "Maritme", "Nord"];
  const categories: Category[] = ["A", "B", "C", "D", "E", "NB"];

  const categoryColors: Record<Category, string> = {
    "A": "bg-green-500",
    "B": "bg-blue-500",
    "C": "bg-yellow-500",
    "D": "bg-orange-500",
    "E": "bg-red-500",
    "NB": "bg-gray-500"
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
            onChange={(e) => onFiltersChange({ ...filters, searchText: e.target.value })}
            className="mt-2"
          />
        </div>

        {/* Status Filter */}
        <FilterSection
          title="Status"
          isExpanded={expandedSections.includes("status")}
          onToggle={() => toggleSection("status")}
        >
          <div className="space-y-2">
            {statuses.map(status => (
              <div key={status} className="flex items-center gap-2">
                <Checkbox
                  id={`status-${status}`}
                  checked={filters.status.includes(status)}
                  onCheckedChange={(checked) => {
                    onFiltersChange({
                      ...filters,
                      status: checked
                        ? [...filters.status, status]
                        : filters.status.filter(s => s !== status)
                    });
                  }}
                />
                <Label htmlFor={`status-${status}`} className="cursor-pointer">
                  {status}
                </Label>
              </div>
            ))}
          </div>
        </FilterSection>

        {/* Sector Filter */}
        <FilterSection
          title="Sector"
          isExpanded={expandedSections.includes("sector")}
          onToggle={() => toggleSection("sector")}
        >
          <div className="space-y-2">
            {sectors.map(sector => (
              <div key={sector} className="flex items-center gap-2">
                <Checkbox
                  id={`sector-${sector}`}
                  checked={filters.sectors.includes(sector)}
                  onCheckedChange={(checked) => {
                    onFiltersChange({
                      ...filters,
                      sectors: checked
                        ? [...filters.sectors, sector]
                        : filters.sectors.filter(s => s !== sector)
                    });
                  }}
                />
                <Label htmlFor={`sector-${sector}`} className="cursor-pointer">
                  {sector}
                </Label>
              </div>
            ))}
          </div>
        </FilterSection>

        {/* Category Filter */}
        <FilterSection
          title="Category"
          isExpanded={expandedSections.includes("category")}
          onToggle={() => toggleSection("category")}
        >
          <div className="space-y-2">
            {categories.map(category => (
              <div key={category} className="flex items-center gap-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={(checked) => {
                    onFiltersChange({
                      ...filters,
                      categories: checked
                        ? [...filters.categories, category]
                        : filters.categories.filter(c => c !== category)
                    });
                  }}
                />
                <Label htmlFor={`category-${category}`} className="flex items-center gap-2 cursor-pointer">
                  <span className={cn("h-3 w-3 rounded-full", categoryColors[category])} />
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </FilterSection>

        {/* Client Filter */}
        <FilterSection
          title="Client"
          isExpanded={expandedSections.includes("client")}
          onToggle={() => toggleSection("client")}
        >
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {clients.map(client => (
              <div key={client} className="flex items-center gap-2">
                <Checkbox
                  id={`client-${client}`}
                  checked={filters.clients.includes(client)}
                  onCheckedChange={(checked) => {
                    onFiltersChange({
                      ...filters,
                      clients: checked
                        ? [...filters.clients, client]
                        : filters.clients.filter(c => c !== client)
                    });
                  }}
                />
                <Label htmlFor={`client-${client}`} className="cursor-pointer text-sm">
                  {client}
                </Label>
              </div>
            ))}
          </div>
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
