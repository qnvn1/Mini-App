import React, { createContext } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const appName = "Example Context App";

  return (
    <AppContext.Provider value={{ appName }}>
      {children}
    </AppContext.Provider>
  );
}