import Cookies from "js-cookie";
import { useState } from "react";

import { AuthContext } from "./AuthContext";

const readSavedUser = () => {
  const savedUser = Cookies.get("user");
  if (!savedUser) return null;
  try {
    return JSON.parse(savedUser);
  } catch (error) {
    console.error("Error parsing user data from cookie:", error);
    Cookies.remove("user");
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  // Read the cookies before the first render so a page refresh stays logged in
  const [user, setUser] = useState(readSavedUser);
  const [token, setToken] = useState(() => Cookies.get("auth_token") || null);

  const login = (token, userData) => {
    setToken(token);
    setUser(userData);
    Cookies.set("auth_token", token, {
      expires: 7,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    Cookies.set("user", JSON.stringify(userData), {
      expires: 7,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    Cookies.remove("auth_token");
    Cookies.remove("user");
  };

  const updateUser = (userData) => {
    setUser(userData);
    Cookies.set("user", JSON.stringify(userData), {
      expires: 7,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
