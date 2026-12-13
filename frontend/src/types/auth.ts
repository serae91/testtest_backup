export interface UserMeResponse {
  id: string;
  keycloakSubject: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

