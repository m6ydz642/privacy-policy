import { redirect } from '@sveltejs/kit';
import { introPath } from '$lib/routes';

export function load() {
  redirect(302, introPath());
}