import { type ApiProjectsResponse } from "@/types";
import { getProjects } from "./ZohoService";

/**
 * Fetches projects from Zoho API
 * @param page - Page number for pagination
 * @param search_term - Search term to filter projects
 * @param status - Status filter
 * @param category - Category filter
 * @param sector - Sector filter
 * @param division - Division filter
 * @param region - Region filter
 * @param debutTravaux - Work start date filter
 * @param finTravaux - Work end date filter
 * @param perPage - Number of items per page
 */
export async function fetchProjects(
  page: number = 1,
  search_term: string = "",
  status: string = "",
  category: string = "",
  sector: string = "",
  division: string = "",
  region: string = "",
  debutTravaux: string = "",
  finTravaux: string = "",
  perPage: number = 20
): Promise<ApiProjectsResponse> {
  try {
    return await getProjects(page, search_term, status, category, sector, division, region, debutTravaux, finTravaux, perPage);
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
}
