import {apiGet} from "@/api";

export const ReceiversService = {
    getSaveReceiversValue(): Promise<{save_receivers: boolean}[]> {
        return apiGet('/save_receivers')
    },
}