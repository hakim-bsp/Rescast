import { type Row } from "@/types"

const ZOHO_DOMAIN = "https://creatorapp.zoho.com";
const GET_ROWS = "GET_ROWS";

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

export async function getRows(page: number, search_term: string): Promise<Row[]> {
    const queryString = `page=${encodeURIComponent(page)}&search=${encodeURIComponent(search_term)}`;
    return ZohoInvokeApi({
       api_name: `${GET_ROWS}?${queryString}`,
       http_method: "GET"
    });
}