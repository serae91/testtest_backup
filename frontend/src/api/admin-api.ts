import type { UserMeResponse } from '@/types/auth.ts';
import type { PageResponse } from '@/types/page.ts';
import { fetchFromBackend } from '@/api/base-api.ts';

const basePath = '/admin';

export function getPaginatedUsers(page: number, size: number = 20): Promise<PageResponse<UserMeResponse>> {
  return fetchFromBackend<PageResponse<UserMeResponse>>(`${ basePath }/users?page=${ page }&size=${ size }`);
}