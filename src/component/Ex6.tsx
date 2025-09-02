import { useEffect, useState } from "react";
import "./Ex6.css";

export default function Ex6() {
  const [lastKey, setLastKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setLastKey(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="key-tracker-container">
      <h2>⌨️ Phím bạn vừa nhấn:</h2>
      <div className="key-display">
        {lastKey || "Hãy nhấn một phím bất kỳ..."}
      </div>
    </div>
  );
}
