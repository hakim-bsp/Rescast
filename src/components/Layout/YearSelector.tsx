import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "lucide-react";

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

  return (
    <div className="flex items-center gap-3">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="h-4 w-4" />
            Years ({selectedYears.length})
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="start">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-sm">Select Years</h4>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={selectAll}
                  className="h-7 text-xs"
                >
                  All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                  className="h-7 text-xs"
                >
                  Clear
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {availableYears.map(year => (
                <label
                  key={year}
                  className="flex items-center gap-2 cursor-pointer hover:bg-surface p-2 rounded transition-colors"
                >
                  <Checkbox
                    checked={selectedYears.includes(year)}
                    onCheckedChange={() => toggleYear(year)}
                  />
                  <span className="text-sm">{year}</span>
                </label>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
      
      {selectedYears.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedYears.map(year => (
            <Badge
              key={year}
              variant="secondary"
              className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
              onClick={() => toggleYear(year)}
            >
              {year} ×
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
