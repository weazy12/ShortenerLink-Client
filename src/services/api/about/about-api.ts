import type { About, UpdateAboutRequest } from "@/types/about";
import type { AxiosInstance } from "axios";


export const ABOUT_API = {
    getAll: async (client : AxiosInstance) : Promise<About> => {
        const response = await client.get('/About');
        return response.data;
    },
    put: async (client : AxiosInstance, aboutInfo: UpdateAboutRequest) : Promise<void> => {
        const response = await client.put('/About', aboutInfo);
        return response.data;
    }
}