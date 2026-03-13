import { createContext, useContext, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import type { AuthState, AuthUser } from "../types/auth";

type AuthContextValue = {
  token: string | null;
  user: AuthUser | null;
  login: (state: AuthState) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadInitialState() {
  const token = localStorage.getItem("parking_token");
  const userRaw = localStorage.getItem("parking_user");

  return {
    token,
    user: userRaw ? (JSON.parse(userRaw) as AuthUser) : null,
  };
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState(loadInitialState);

  const value = useMemo<AuthContextValue>(
    () => ({
      token: state.token,
      user: state.user,
      login: (authState) => {
        localStorage.setItem("parking_token", authState.token);
        localStorage.setItem("parking_user", JSON.stringify(authState.user));
        setState({ token: authState.token, user: authState.user });
      },
      logout: () => {
        localStorage.removeItem("parking_token");
        localStorage.removeItem("parking_user");
        setState({ token: null, user: null });
      },
    }),
    [state.token, state.user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
