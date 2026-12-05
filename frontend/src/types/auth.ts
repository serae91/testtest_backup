export interface UserMeResponse {
  id: string;
  keycloakSubject: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

