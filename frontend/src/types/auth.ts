export interface UserMeResponse {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
}

export interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserMeResponse | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}