import { resolve, asset } from '$app/paths';

export const introPath = () => resolve('/nback/intro');
export const privacyPath = () => resolve('/nback');
export const screenshot = (filename: string) => asset(`/nback/images/${filename}`);