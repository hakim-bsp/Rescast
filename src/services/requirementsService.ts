import { getRequirements } from "./ZohoService";
import { ApiRequirements, ApiCategory, ApiSector, ApiStatus } from "@/types";

/**
 * Fetches all requirements data (categories, sectors, statuses) from Zoho API
 */
export async function fetchRequirements(): Promise<ApiRequirements> {
  try {
    return await getRequirements();
  } catch (error) {
    console.error("Error fetching requirements:", error);
    throw error;
  }
}

/**
 * Fetches only categories
 */
export async function fetchCategories(): Promise<ApiCategory[]> {
  try {
    const requirements = await getRequirements();
    return requirements.categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

/**
 * Fetches only sectors
 */
export async function fetchSectors(): Promise<ApiSector[]> {
  try {
    const requirements = await getRequirements();
    return requirements.secteures; // Note: API uses "secteures"
  } catch (error) {
    console.error("Error fetching sectors:", error);
    throw error;
  }
}

/**
 * Fetches only statuses
 */
export async function fetchStatuses(): Promise<ApiStatus[]> {
  try {
    const requirements = await getRequirements();
    return requirements.statuses;
  } catch (error) {
    console.error("Error fetching statuses:", error);
    throw error;
  }
}
