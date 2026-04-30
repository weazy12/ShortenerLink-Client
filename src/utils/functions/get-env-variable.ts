export function getEnvVariable(varName: keyof ImportMetaEnv, fallback?: string): string {
    const value = (import.meta.env[varName] as string | undefined) ?? fallback;
    if (typeof value !== 'string' || value.trim() === '') {
        throw new Error(`Missing environment variable: ${varName}`);
    }
    return value;
}
