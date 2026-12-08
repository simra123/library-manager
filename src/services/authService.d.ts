import type { AuthUser } from "@/store/authStore";

type LoginCredentials = {
  email: string;
  password: string;
};

type AuthSession = {
  token: string;
  user: AuthUser;
};

export function loginAdmin(credentials: LoginCredentials): Promise<AuthSession>;
export function loginStudent(credentials: LoginCredentials): Promise<AuthSession>;
export function forgotPassword(input: { email: string }): Promise<{
  ok: true;
  email: string;
}>;
export function logout(): Promise<{ ok: true }>;
