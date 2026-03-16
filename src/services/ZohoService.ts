import { type ApiProject, type ApiProjectsResponse, type ApiRequirements, type ApiSummary } from "@/types"

const ZOHO_DOMAIN = "https://creatorapp.zoho.com";
const GET_PROJECTS = "GET_PROJECTS";
const GET_REQUIREMENTS = "GET_REQUIREMENTS";
const GET_SUMMARY = "GET_SUMMARY ";

async function ZohoInvokeApi(config: any) {
    try {
        const response = await ZOHO.CREATOR.DATA.invokeCustomApi({
            content_type: "application/json",
            ...config
        });
        return response.result;
    } catch (error: any) {
        throw error;
    }
}

async function openUrl(direction: string) {
    const { appLinkName, scope, envUrlFragment } = await ZOHO.CREATOR.UTIL.getInitParams(); 
    ZOHO.CREATOR.UTIL.navigateParentURL({
        action: "open",
        url: `${ZOHO_DOMAIN}/${scope}${envUrlFragment}/${appLinkName}/${direction}`,
        window: "same"
    });
}

export async function getProjects(page: number, search_term: string, status: string, category: string, sector: string, division: string, region: string, debutTravaux: string, finTravaux: string, perPage: number): Promise<ApiProjectsResponse> {
    const queryString = `page=${encodeURIComponent(page)}&search_term=${encodeURIComponent(search_term)}&status=${encodeURIComponent(status)}&category=${encodeURIComponent(category)}&sector=${encodeURIComponent(sector)}&division=${encodeURIComponent(division)}&region=${encodeURIComponent(region)}&debutTravaux=${encodeURIComponent(debutTravaux)}&finTravaux=${encodeURIComponent(finTravaux)}&perPage=${encodeURIComponent(perPage)}`;
    return ZohoInvokeApi({
       api_name: `${GET_PROJECTS}?${queryString}`,
       http_method: "GET"
    });
}

export async function getRequirements(): Promise<ApiRequirements> {
    return ZohoInvokeApi({
       api_name: GET_REQUIREMENTS,
       http_method: "GET"
    });
}

export async function getSummary(): Promise<ApiSummary> {
    return ZohoInvokeApi({
       api_name: GET_SUMMARY,
       http_method: "GET"
    });
}