import { useState, useEffect } from "react";
import { ApiRequirements } from "@/types";
import { fetchRequirements } from "@/services/requirementsService";

/**
 * Hook to fetch and manage requirements data (categories, sectors, statuses)
 * This data is fetched once and cached for the session
 */
export function useRequirements() {
  const [requirements, setRequirements] = useState<ApiRequirements | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadRequirements = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchRequirements();
        setRequirements(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to fetch requirements"));
        console.error("Error loading requirements:", err);
      } finally {
        setLoading(false);
      }
    };

    loadRequirements();
  }, []);

  return {
    categories: requirements?.categories || [],
    sectors: requirements?.secteures || [], // Note: API uses "secteures"
    statuses: requirements?.statuses || [],
    years: requirements?.years || [],
    divisions: requirements?.divisions || [],
    regions: requirements?.regions || [],
    loading,
    error
  };
}
