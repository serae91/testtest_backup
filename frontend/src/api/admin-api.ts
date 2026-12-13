import type { UserMeResponse } from '@/types/auth.ts';
import { fetchFromBackend } from '@/api/base-api.ts';

const basePath = '/admin';

export function getPaginatedUsers(page: number, size: number = 20): Promise<UserMeResponse[]> {
  return fetchFromBackend<UserMeResponse[]>(`${ basePath }/users?page=${ page }&size=${ size }`);
}