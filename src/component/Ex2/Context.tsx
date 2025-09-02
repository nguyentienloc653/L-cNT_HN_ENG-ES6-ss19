import { useTheme } from "./ThemeContext";

export const Context = () => {
  const { theme } = useTheme(); // <-- gọi hàm hook

  return (
    <div>
      <main className={`content ${theme}`}>
        <p>Đây là phần nội dung chính của ứng dụng.</p>
        <p>
          Theme hiện tại: <strong>{theme.toUpperCase()}</strong>
        </p>
      </main>
    </div>
  );
};
