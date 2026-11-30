import { createContext } from "react";
import type { User } from "firebase/auth";

export type Role = "admin" | "student";

export type AuthContextValue = {
  user: User | null;
  role: Role | null;
  loading: boolean;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);