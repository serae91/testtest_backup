import keycloak from '@/keycloak.ts';

export type Endpoint = `/${ string }`;

export async function fetchFromBackend<T = unknown>(
  endpoint: Endpoint,
  options: RequestInit = {},
  mediaType?: string
): Promise<T> {
  try {
    await keycloak.updateToken(30);
  } catch (error) {
    console.error('Session expired, login required', error);
    await keycloak.login();
    throw new Error('Not authentified');
  }

  const headers = new Headers(options.headers);
  headers.set('Content-Type', mediaType ?? 'application/json');
  if (keycloak.token) {
    headers.set('Authorization', `Bearer ${ keycloak.token }`);
  }

  const response = await fetch(`http://localhost:8080${ endpoint }`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${ response.status } ${ response.statusText }`);
  }

  return response.json() as Promise<T>;
}