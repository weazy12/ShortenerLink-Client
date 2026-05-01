const USERNAME_CLAIMS = [
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
    'unique_name',
    'name',
    'email',
];

export const getUserNameFromToken = (token: string): string => {
    const payload = decodeJwtPayload(token);
    for (const claim of USERNAME_CLAIMS) {
        if (typeof payload[claim] === 'string') return payload[claim];
    }
    return 'User';
};

export const decodeJwtPayload = (token: string): Record<string, unknown> => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch {
        return {};
    }
};
