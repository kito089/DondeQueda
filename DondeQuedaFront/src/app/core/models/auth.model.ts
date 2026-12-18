export interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'business';
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}
