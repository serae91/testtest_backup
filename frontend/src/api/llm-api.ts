import { type Endpoint, fetchFromBackend } from '@/api/base-api.ts';

const basePath = '/llm';

async function fetchFromLlmController<T = unknown>(
  endpoint: Endpoint,
  options: RequestInit = {},
  mediaType?: string
): Promise<T> {
  return fetchFromBackend<T>(`${ basePath }${ endpoint }`, options, mediaType);
}

export interface AnswerResponse {
  answer: string;
}

export async function askLlm(prompt: string): Promise<unknown> {
  return fetchFromLlmController<unknown>('/ask', {body: prompt, method: 'POST'}, 'text/plain');
}