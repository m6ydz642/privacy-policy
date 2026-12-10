import { resolve, asset } from '$app/paths';

export type Locale = 'ko' | 'en';

export const introPath = (locale: Locale = 'ko') =>
  locale === 'en' ? resolve('/nback/intro/en') : resolve('/nback/intro');

export const privacyPath = (locale: Locale = 'ko') =>
  locale === 'en' ? resolve('/nback/en') : resolve('/nback');

export const screenshot = (filename: string) => asset(`/nback/images/${filename}`);