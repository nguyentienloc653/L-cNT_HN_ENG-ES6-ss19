import { type ReactNode, useState } from "react";
import { ThemeContext, type ThemeContextType } from "./ThemeContext";

interface ThemeProvideProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProvideProps) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const value: ThemeContextType = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
