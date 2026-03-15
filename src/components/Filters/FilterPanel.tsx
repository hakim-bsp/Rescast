import { useState, useEffect } from "react";
import { X, Filter, ChevronDown, Search, Loader2, Calendar as CalendarIcon } from "lucide-react";
import { format, parse } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { FilterState } from "@/types";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRequirements } from "@/hooks/useRequirements";

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: Partial<FilterState>) => void;
  onClearFilters: () => void;
}

export function FilterPanel({
  filters,
  onFiltersChange,
  onClearFilters
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["status", "sector", "category", "division", "region", "dates"]);

  // Track pending filter changes locally
  const [pendingFilters, setPendingFilters] = useState<FilterState>(filters);

  // Sync pending filters when applied filters change from outside
  useEffect(() => {
    setPendingFilters(filters);
  }, [filters]);

  // Fetch requirements data from API
  const { categories, sectors, statuses, divisions, regions, loading: requirementsLoading } = useRequirements();

  // Lock body scroll when panel is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const activeFilterCount =
    (pendingFilters.status ? 1 : 0) +
    (pendingFilters.sectors ? 1 : 0) +
    (pendingFilters.categories ? 1 : 0) +
    (pendingFilters.divisions ? 1 : 0) +
    (pendingFilters.regions ? 1 : 0) +
    (pendingFilters.debutTravaux ? 1 : 0) +
    (pendingFilters.finTravaux ? 1 : 0) +
    (pendingFilters.searchText ? 1 : 0);

  // Helper to convert string date (yyyy-MM-dd) to Date object
  const parseDate = (dateStr: string): Date | undefined => {
    if (!dateStr) return undefined;
    try {
      return parse(dateStr, "yyyy-MM-dd", new Date());
    } catch {
      return undefined;
    }
  };

  // Helper to convert Date to string (yyyy-MM-dd)
  const formatDate = (date: Date | undefined): string => {
    if (!date) return "";
    return format(date, "yyyy-MM-dd");
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="gap-2 relative hover:shadow-md transition-all duration-200"
      >
        <Filter className="h-4 w-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="ml-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center font-medium animate-in fade-in zoom-in duration-200">
            {activeFilterCount}
          </span>
        )}
      </Button>
    );
  }

  return (
    <>
      {/* Backdrop Overlay without blur */}
      <div
        className="fixed inset-0 bg-black/40 z-40 animate-in fade-in duration-200"
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Panel with slide animation */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-card border-l shadow-2xl z-50 animate-in slide-in-from-right duration-300 ease-out">
        {/* Custom Scrollbar Styling */}
        <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent hover:scrollbar-thumb-muted-foreground/30">
          <div className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between sticky top-0 bg-card pb-3 border-b">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Filter className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Filters</h2>
                  {activeFilterCount > 0 && (
                    <p className="text-[10px] text-muted-foreground">
                      {activeFilterCount} active {activeFilterCount === 1 ? 'filter' : 'filters'}
                    </p>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Search Input */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Search Projects</Label>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Type to search..."
                  value={pendingFilters.searchText}
                  onChange={(e) => setPendingFilters({ ...pendingFilters, searchText: e.target.value })}
                  className="pl-8 h-9 text-sm bg-muted/50 border-muted hover:border-muted-foreground/30 focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
            </div>

            {/* Two-column grid for filter sections */}
            <div className="grid grid-cols-2 gap-3">
              {/* Status Filter */}
              <FilterSection
                title="Status"
                count={pendingFilters.status ? 1 : 0}
                isExpanded={expandedSections.includes("status")}
                onToggle={() => toggleSection("status")}
              >
                {requirementsLoading ? (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Loading...
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Select
                      value={pendingFilters.status || undefined}
                      onValueChange={(value) => setPendingFilters({ ...pendingFilters, status: value })}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((status) => (
                          <SelectItem key={status.id} value={status.id}>
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {pendingFilters.status && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPendingFilters({ ...pendingFilters, status: "" })}
                        className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                )}
              </FilterSection>

              {/* Sector Filter */}
              <FilterSection
                title="Sector"
                count={pendingFilters.sectors ? 1 : 0}
                isExpanded={expandedSections.includes("sector")}
                onToggle={() => toggleSection("sector")}
              >
                {requirementsLoading ? (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Loading...
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Select
                      value={pendingFilters.sectors || undefined}
                      onValueChange={(value) => setPendingFilters({ ...pendingFilters, sectors: value })}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        {sectors.map((sector) => (
                          <SelectItem key={sector.id} value={sector.id}>
                            {sector.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {pendingFilters.sectors && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPendingFilters({ ...pendingFilters, sectors: "" })}
                        className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                )}
              </FilterSection>

              {/* Category Filter */}
              <FilterSection
                title="Category"
                count={pendingFilters.categories ? 1 : 0}
                isExpanded={expandedSections.includes("category")}
                onToggle={() => toggleSection("category")}
              >
                {requirementsLoading ? (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Loading...
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Select
                      value={pendingFilters.categories || undefined}
                      onValueChange={(value) => setPendingFilters({ ...pendingFilters, categories: value })}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {pendingFilters.categories && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPendingFilters({ ...pendingFilters, categories: "" })}
                        className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                )}
              </FilterSection>

              {/* Division Filter */}
              <FilterSection
                title="Division"
                count={pendingFilters.divisions ? 1 : 0}
                isExpanded={expandedSections.includes("division")}
                onToggle={() => toggleSection("division")}
              >
                {requirementsLoading ? (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Loading...
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Select
                      value={pendingFilters.divisions || undefined}
                      onValueChange={(value) => setPendingFilters({ ...pendingFilters, divisions: value })}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        {divisions.map((division) => (
                          <SelectItem key={division.id} value={division.id}>
                            {division.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {pendingFilters.divisions && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPendingFilters({ ...pendingFilters, divisions: "" })}
                        className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                )}
              </FilterSection>

              {/* Region Filter */}
              <FilterSection
                title="Region"
                count={pendingFilters.regions ? 1 : 0}
                isExpanded={expandedSections.includes("region")}
                onToggle={() => toggleSection("region")}
              >
                {requirementsLoading ? (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Loading...
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Select
                      value={pendingFilters.regions || undefined}
                      onValueChange={(value) => setPendingFilters({ ...pendingFilters, regions: value })}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        {regions.map((region) => (
                          <SelectItem key={region.id} value={region.id}>
                            {region.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {pendingFilters.regions && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPendingFilters({ ...pendingFilters, regions: "" })}
                        className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                )}
              </FilterSection>

              {/* Début Travaux Date Picker */}
              <FilterSection
                title="Début Travaux"
                count={pendingFilters.debutTravaux ? 1 : 0}
                isExpanded={expandedSections.includes("dates")}
                onToggle={() => toggleSection("dates")}
              >
                <div className="space-y-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-8 justify-start text-left text-xs font-normal",
                          !pendingFilters.debutTravaux && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                        {pendingFilters.debutTravaux
                          ? format(parseDate(pendingFilters.debutTravaux)!, "dd/MM/yyyy")
                          : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={parseDate(pendingFilters.debutTravaux)}
                        onSelect={(date) => setPendingFilters({ ...pendingFilters, debutTravaux: formatDate(date) })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  {pendingFilters.debutTravaux && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setPendingFilters({ ...pendingFilters, debutTravaux: "" })}
                      className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </FilterSection>

              {/* Fin Travaux Date Picker */}
              <FilterSection
                title="Fin Travaux"
                count={pendingFilters.finTravaux ? 1 : 0}
                isExpanded={expandedSections.includes("dates")}
                onToggle={() => toggleSection("dates")}
              >
                <div className="space-y-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-8 justify-start text-left text-xs font-normal",
                          !pendingFilters.finTravaux && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                        {pendingFilters.finTravaux
                          ? format(parseDate(pendingFilters.finTravaux)!, "dd/MM/yyyy")
                          : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={parseDate(pendingFilters.finTravaux)}
                        onSelect={(date) => setPendingFilters({ ...pendingFilters, finTravaux: formatDate(date) })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  {pendingFilters.finTravaux && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setPendingFilters({ ...pendingFilters, finTravaux: "" })}
                      className="h-5 w-full text-[10px] text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </FilterSection>
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t space-y-2">
              {activeFilterCount > 0 && (
                <Button
                  variant="outline"
                  onClick={() => {
                    onClearFilters();
                    setIsOpen(false);
                  }}
                  className="w-full h-9 text-sm hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all"
                >
                  <X className="h-3.5 w-3.5 mr-2" />
                  Clear All Filters
                </Button>
              )}
              <Button
                onClick={() => {
                  onFiltersChange(pendingFilters);
                  setIsOpen(false);
                }}
                className="w-full h-9 text-sm font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function FilterSection({
  title,
  count,
  isExpanded,
  onToggle,
  children
}: {
  title: string;
  count?: number;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-muted rounded-lg overflow-hidden hover:border-muted-foreground/30 transition-colors">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-2.5 hover:bg-muted/50 transition-all group"
      >
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-xs">{title}</span>
          {count! > 0 && (
            <span className="h-4 w-4 rounded-full bg-primary text-[10px] text-primary-foreground flex items-center justify-center font-medium">
              {count}
            </span>
          )}
        </div>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-all duration-300 text-muted-foreground group-hover:text-foreground",
            isExpanded && "transform rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-2.5 pb-2.5 pt-1.5 border-t border-muted/50">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
