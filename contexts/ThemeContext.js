"use client";

import {createContext, useContext, useEffect, useState} from "react";

const ThemeContext = createContext();

// ThemeProvider는 클라이언트 컴포넌트 이므로 document 객체에 접근 가능
export function ThemeProvider({children}) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);
  return <ThemeContext.Provider value={{theme, setTheme}}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error("ThemeContext 안에서 써야합니다");
  }
  return themeContext;
}
