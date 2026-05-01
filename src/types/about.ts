export interface About{
    id: number;
    title: string;
    description: string;
    author: string;
}

export interface UpdateAboutRequest {
    title: string;
    description: string;
    author: string;
}