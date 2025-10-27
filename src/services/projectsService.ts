import { Project } from "@/types";
import { getProjects } from "./ZohoService";

/**
 * Fetches projects from Zoho API
 * @param page - Page number for pagination
 * @param search_term - Search term to filter projects
 * @param status - Status filter
 * @param category - Category filter
 * @param sector - Sector filter
 * @param client - Client filter
 */
export async function fetchProjects(
  page: number = 1,
  search_term: string = "",
  status: string = "",
  category: string = "",
  sector: string = "",
  client: string = ""
): Promise<Project[]> {
  try {
    return await getProjects(page, search_term, status, category, sector, client);
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
}
