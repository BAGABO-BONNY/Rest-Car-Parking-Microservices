export type UserRole = "ADMIN" | "ATTENDANT";

export interface AuthUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
}

export interface AuthState {
  token: string;
  user: AuthUser;
}
