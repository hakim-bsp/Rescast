import { Project } from "@/types/project";
import { generateMockProjects } from "@/utils/mockData";

/**
 * Simulates an API call to fetch projects with a 1 second delay
 */
export async function fetchProjects(): Promise<Project[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return generateMockProjects();
}
