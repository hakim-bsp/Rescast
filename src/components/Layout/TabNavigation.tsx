import { cn } from "@/lib/utils";

interface TabNavigationProps {
  activeTab: "projects" | "summary";
  onTabChange: (tab: "projects" | "summary") => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="border-b bg-card">
      <div className="flex gap-1 px-6">
        <button
          onClick={() => onTabChange("projects")}
          className={cn(
            "px-4 py-3 text-sm font-medium transition-colors relative",
            activeTab === "projects"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Projects Table
          {activeTab === "projects" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => onTabChange("summary")}
          className={cn(
            "px-4 py-3 text-sm font-medium transition-colors relative",
            activeTab === "summary"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Summary Dashboard
          {activeTab === "summary" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      </div>
    </div>
  );
}
