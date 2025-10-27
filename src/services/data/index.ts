/**
 * Data exports - Now using dynamic API data instead of static JSON
 *
 * This file provides easy access to requirements data (categories, sectors, statuses)
 * The data is fetched from the Zoho API via ZohoService
 */

export {
  fetchRequirements,
  fetchCategories,
  fetchSectors,
  fetchStatuses
} from "../requirementsService";

// Re-export types for convenience
export type { ApiRequirements, ApiCategory, ApiSector, ApiStatus } from "@/types";
