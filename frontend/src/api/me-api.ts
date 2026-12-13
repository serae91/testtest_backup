import { type Endpoint, fetchFromBackend } from '@/api/base-api.ts';
import type { UserMeResponse } from '@/types/auth.ts';

const basePath = '/me';

async function fetchFromMeController<T = unknown>(endpoint: Endpoint,
                                                  options: RequestInit = {}): Promise<T> {
  return fetchFromBackend<T>(`${ basePath }${ endpoint }`, options);
}

export async function authMe(): Promise<UserMeResponse> {
  return fetchFromMeController<UserMeResponse>('/sync', {method: 'POST'});
}