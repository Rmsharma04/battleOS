import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  clearToken,
  fetchMe,
  loginRequest,
  routeForRole,
  setToken,
} from "@/lib/auth";

const AuthContext = createContext({
  user: null,
  status: "loading",     // "loading" | "authed" | "anon"
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  // On mount, check for an existing token and try to hydrate the session.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const me = await fetchMe();
        if (cancelled) return;
        if (me) {
          setUser(me);
          setStatus("authed");
        } else {
          setStatus("anon");
        }
      } catch {
        if (!cancelled) setStatus("anon");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async ({ eventCode, username, password }) => {
    const { token, user: me } = await loginRequest({
      eventCode,
      username,
      password,
    });
    setToken(token);
    setUser(me);
    setStatus("authed");
    return me;
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
    setStatus("anon");
  }, []);

  return (
    <AuthContext.Provider value={{ user, status, login, logout, routeForRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
