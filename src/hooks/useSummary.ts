import { useState, useEffect } from "react";
import { ApiSummary } from "@/types";
import { getSummary } from "@/services/ZohoService";

/**
 * Hook to fetch and manage summary data (quarterly revenues, KPIs)
 * This data is fetched when the summary tab is active
 */
export function useSummary() {
  const [summary, setSummary] = useState<ApiSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSummary();
        setSummary(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to fetch summary"));
        console.error("Error loading summary:", err);
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  return {
    summary,
    loading,
    error
  };
}
