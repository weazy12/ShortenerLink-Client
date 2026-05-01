import * as Yup from 'yup';
import type { ShortLink } from '@/types/shortLink';

export const createShortLinkSchema = (shortLinks: ShortLink[]) =>
  Yup.object({
    longUrl: Yup.string()
      .trim()
      .required('URL is required')
      .url('Invalid URL format')
      .test(
        'not-already-shortened',
        'This URL has already been shortened',
        (value) => !shortLinks.some((link) => link.longUrl === value)
      )
      .test(
        'not-a-short-url',
        'This is already a shortened URL',
        (value) => !shortLinks.some((link) => link.shortUrl === value)
      ),
  });

export const SHORTLINK_VALIDATION = {
  validate: async (longUrl: string, shortLinks: ShortLink[]): Promise<string | null> => {
    try {
      await createShortLinkSchema(shortLinks).validate({ longUrl });
      return null;
    } catch (error) {
      if (error instanceof Yup.ValidationError) return error.message;
      return 'Validation failed';
    }
  },
};
