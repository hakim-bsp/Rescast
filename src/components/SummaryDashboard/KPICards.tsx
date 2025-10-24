import { TrendingUp, Folder, DollarSign, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KPICardsProps {
  totalPotential: number;
  activeProjects: number;
  currentQuarterRevenue: number;
  corporateTarget: number;
}

export function KPICards({
  totalPotential,
  activeProjects,
  currentQuarterRevenue,
  corporateTarget
}: KPICardsProps) {
  const targetProgress = (currentQuarterRevenue / corporateTarget) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total Potential</p>
            <p className="text-3xl font-bold mt-2">{totalPotential.toFixed(2)}M$</p>
            <p className="text-xs text-success mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              All active projects
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Active Projects</p>
            <p className="text-3xl font-bold mt-2">{activeProjects}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Projects in pipeline
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
            <Folder className="h-6 w-6 text-success" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Current Quarter</p>
            <p className="text-3xl font-bold mt-2">{currentQuarterRevenue.toFixed(2)}M$</p>
            <p className="text-xs text-muted-foreground mt-1">
              Q4 2025 revenue
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-warning" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">vs. Target</p>
            <p className="text-3xl font-bold mt-2">{targetProgress.toFixed(0)}%</p>
            <div className="w-full bg-accent rounded-full h-2 mt-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${Math.min(targetProgress, 100)}%` }}
              />
            </div>
          </div>
          <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Target className="h-6 w-6 text-destructive" />
          </div>
        </div>
      </Card>
    </div>
  );
}
