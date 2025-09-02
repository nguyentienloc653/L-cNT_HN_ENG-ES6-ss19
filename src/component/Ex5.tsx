import { useState } from "react";
import "./Ex5.css";

export default function Ex5() {
  const quotes: string[] = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Không học sau khổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
  ];

  const [quote, setQuote] = useState<string>("Nhấn nút để lấy câu nói hay");

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="quote-container">
      <h2>
        <span role="img" aria-label="brain">
          🧠
        </span>{" "}
        Câu nói truyền cảm hứng hôm nay:
      </h2>
      <p className="quote">“{quote}”</p>
      <button onClick={getRandomQuote} className="quote-btn">
        Lấy câu nói mới
      </button>
    </div>
  );
}
