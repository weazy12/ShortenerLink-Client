export interface ShortLink {
    id: number;
    longUrl: string;
    shortUrl: string;
    createdAt: string;
    userId: number;
    userName: string;
}

export interface CreateShortLinkRequest {
    longUrl: string;
}