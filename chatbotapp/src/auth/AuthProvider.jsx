import React, { createContext, useContext, useEffect, useState } from "react";
import { NhostClient } from "@nhost/nhost-js";

const nhost = new NhostClient({
  subdomain: import.meta.env.VITE_NHOST_SUBDOMAIN,
  region: import.meta.env.VITE_NHOST_REGION,
});

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    nhost.auth.onAuthStateChanged((event, session) => {
      setUser(session?.user || null);
    });
    setUser(nhost.auth.getUser());
  }, []);

  return (
    <AuthContext.Provider value={{ user, nhost }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);