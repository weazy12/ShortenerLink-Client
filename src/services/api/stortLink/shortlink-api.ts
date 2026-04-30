import type { AxiosInstance } from "axios";
import type { ShortLink } from "@/types/shortLink";

export const ShortLinkAPI = {
    getAll: async (client : AxiosInstance) : Promise<ShortLink[]> => {
        const response = await client.get('/ShortUrl');
        return response.data;
    },
    getById: async (client : AxiosInstance, id: number) : Promise<ShortLink> => {
        const response = await client.get(`/ShortUrl/${id}`);
        return response.data;
    },
    post: async (client : AxiosInstance, longUrl: string) : Promise<ShortLink> => {
        const response = await client.post('/ShortUrl', { longUrl });
        return response.data;
    },
    delete: async (client : AxiosInstance, id: number) : Promise<void> => {
        await client.delete(`/ShortUrl/${id}`);
    },
}