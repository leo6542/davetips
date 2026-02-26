import { createContext, useContext } from "react";

export const AuthContext = createContext({
  isAuth: false,
  setIsAuth: () => {},
  isAdmin: false,
  setIsAdmin: () => {},
  username: "",
  setUsername: () => {}
});

export function useAuth() {
  return useContext(AuthContext);
}
