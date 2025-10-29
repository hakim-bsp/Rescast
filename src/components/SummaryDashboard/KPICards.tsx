import { Hash, DollarSign, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KPICardsProps {
  totalNB: number;
  totalRevenue: number;
  totalNbRevenue: number;
}

export function KPICards({
  totalNB,
  totalRevenue,
  totalNbRevenue
}: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total NB</p>
            <p className="text-3xl font-bold mt-2">{totalNB}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Total number
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <Hash className="h-6 w-6 text-blue-500" />
          </div>
        </div>
      </Card>

      <Card className="p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total Revenue</p>
            <p className="text-3xl font-bold mt-2">{totalRevenue.toFixed(2)}M$</p>
            <p className="text-xs text-muted-foreground mt-1">
              Total revenue
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
            <DollarSign className="h-6 w-6 text-green-500" />
          </div>
        </div>
      </Card>

      <Card className="p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total NB Revenue</p>
            <p className="text-3xl font-bold mt-2">{totalNbRevenue.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              NB revenue metric
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-purple-500" />
          </div>
        </div>
      </Card>
    </div>
  );
}
