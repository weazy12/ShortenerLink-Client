import { getEnvVariable } from "@/utils/functions/get-env-variable";

export const API_ROUTES = {
    BASE: getEnvVariable('VITE_BACKEND_URL'),
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh-token',
    LOGOUT: '/auth/logout',
    SHORT_URLS: '/urls',
    SHORT_URL_INFO: '/urls/:id',
}