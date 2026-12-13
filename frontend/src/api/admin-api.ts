import type { UserMeResponse } from '@/types/auth.ts';
import type { PageResponse } from '@/types/page.ts';
import { type Endpoint, fetchFromBackend } from '@/api/base-api.ts';

const basePath = '/admin';

async function fetchFromAdminController<T = unknown>(
  endpoint: Endpoint,
  options: RequestInit = {}
): Promise<T> {
  return fetchFromBackend<T>(`${ basePath }${ endpoint }`, options);
}

export async function getPaginatedUsers(page: number, size: number = 20): Promise<PageResponse<UserMeResponse>> {
  return fetchFromAdminController<PageResponse<UserMeResponse>>(`/users?page=${ page }&size=${ size }`);
}