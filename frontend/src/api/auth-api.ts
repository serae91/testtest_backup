import { fetchFromBackend } from '@/api/base-api.ts';
import type { UserMeResponse } from '@/types/auth.ts';

export function authMe(): Promise<UserMeResponse> {
  return fetchFromBackend<UserMeResponse>('/me/sync', {method: 'POST'});
}