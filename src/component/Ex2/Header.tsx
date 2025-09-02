import { useTheme } from "./ThemeContext";

export const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`header ${theme}`}>
      <h1>My Themed App</h1>
      <button onClick={toggleTheme} className="theme-toggle">
        Toggle Theme
      </button>
    </header>
  );
};
