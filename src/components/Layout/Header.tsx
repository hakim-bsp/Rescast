import { Building2 } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 border-b bg-card flex items-center px-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
          <Building2 className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">CRM Lead Management</h1>
          <p className="text-xs text-muted-foreground">Construction Projects Pipeline</p>
        </div>
      </div>
    </header>
  );
}
