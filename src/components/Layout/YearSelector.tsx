import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface YearSelectorProps {
  availableYears: number[];
  selectedYears: number[];
  onYearsChange: (years: number[]) => void;
}

export function YearSelector({
  availableYears,
  selectedYears,
  onYearsChange,
}: YearSelectorProps) {
  const currentYear = new Date().getFullYear();

  const toggleYear = (year: number) => {
    if (selectedYears.includes(year)) {
      onYearsChange(selectedYears.filter(y => y !== year));
    } else {
      onYearsChange([...selectedYears, year].sort());
    }
  };

  const selectAll = () => {
    onYearsChange(availableYears);
  };

  const clearAll = () => {
    onYearsChange([]);
  };

  const isYearSelected = (year: number) => selectedYears.includes(year);

  // Loading state
  if (availableYears.length === 0) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-md border">
        <Calendar className="h-3.5 w-3.5 text-muted-foreground animate-pulse" />
        <span className="text-xs text-muted-foreground">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "h-8 gap-2",
              selectedYears.length > 0 && "border-primary text-primary"
            )}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span className="font-medium">
              {selectedYears.length > 0
                ? `${selectedYears.length} ${selectedYears.length === 1 ? 'Year' : 'Years'}`
                : 'Select Years'}
            </span>
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-72 p-3" align="start">
          {/* Header */}
          <div className="flex items-center justify-between mb-3 pb-2 border-b">
            <span className="text-sm font-semibold">Years</span>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={selectAll}
                className="h-6 px-2 text-xs"
              >
                All
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="h-6 px-2 text-xs"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Years Grid */}
          <div className="grid grid-cols-4 gap-1.5 max-h-64 overflow-y-auto">
            {availableYears.map((year) => {
              const isSelected = isYearSelected(year);
              const isCurrent = year === currentYear;

              return (
                <button
                  key={year}
                  onClick={() => toggleYear(year)}
                  className={cn(
                    "relative h-9 rounded-md text-sm font-medium transition-all",
                    "hover:bg-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    isSelected
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted hover:bg-muted/80"
                  )}
                >
                  {year}
                  {isSelected && (
                    <Check className="absolute top-0.5 right-0.5 h-3 w-3" />
                  )}
                  {isCurrent && !isSelected && (
                    <div className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>

      {/* Selected Years Pills */}
      {selectedYears.length > 0 && selectedYears.length <= 6 && (
        <>
          <div className="h-4 w-px bg-border" />
          <div className="flex gap-1.5 flex-wrap">
            {selectedYears.map((year) => (
              <Badge
                key={year}
                variant="secondary"
                className="h-6 px-2 text-xs font-medium cursor-pointer hover:bg-primary/20 transition-colors"
                onClick={() => toggleYear(year)}
              >
                {year}
                <X className="ml-1 h-2.5 w-2.5" />
              </Badge>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
